package service;

import exception.BookingException;
import model.*;
import payment.*;
import policy.*;
import repository.CinemaRepository;
import utils.IdGenerator;
import utils.Validator;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

public class BookingService {
    private final CinemaRepository repository;

    public BookingService(CinemaRepository repository) {
        this.repository = repository;
    }

    public User login(String usernameOrPhone, String password) throws BookingException {
        Validator.validateNotEmpty(usernameOrPhone, "Tên đăng nhập / SĐT");
        Validator.validateNotEmpty(password, "Mật khẩu");

        String key = usernameOrPhone.trim().toLowerCase();
        Staff staff = repository.getStaffs().get(key);
        if (staff != null && staff.getPassword().equals(password)) {
            return staff;
        }
        for (Customer c : repository.getCustomers().values()) {
            if ((c.getUsername().equalsIgnoreCase(key) || c.getPhone().equals(key)) && c.getPassword().equals(password)) {
                return c;
            }
        }
        throw new BookingException("Tên đăng nhập hoặc mật khẩu không chính xác!");
    }

    public Customer registerCustomer(String fullName, String username, String phone, String email, String password) throws BookingException {
        Validator.validateNotEmpty(fullName, "Họ và tên");
        Validator.validateNotEmpty(username, "Tên đăng nhập");
        Validator.validatePhone(phone);
        if (password == null || password.length() < 4) {
            throw new BookingException("Mật khẩu phải có ít nhất 4 ký tự!");
        }
        String uKey = username.trim().toLowerCase();
        if (repository.getCustomers().containsKey(uKey) || repository.getStaffs().containsKey(uKey)) {
            throw new BookingException("Tên đăng nhập '" + username + "' đã tồn tại!");
        }
        Customer c = new Customer("U-" + System.currentTimeMillis() % 100000, uKey, password,
                fullName.trim(), phone.trim(), email == null ? "" : email.trim(), CustomerType.NORMAL);
        repository.getCustomers().put(uKey, c);
        repository.saveAll();
        return c;
    }

    public Customer upgradeCustomerTier(String username, CustomerType newType, String schoolName, String studentId) throws BookingException {
        Customer c = repository.getCustomers().get(username.toLowerCase());
        if (c == null) {
            throw new BookingException("Vui lòng đăng nhập tài khoản khách hàng trước khi nâng cấp!");
        }
        if (newType == CustomerType.STUDENT) {
            Validator.validateStudentVerification(schoolName, studentId);
            c.setSchoolName(schoolName.trim());
            c.setStudentId(studentId.trim());
        }
        c.setCustomerType(newType);
        repository.saveAll();
        return c;
    }

    public TicketPricePolicy resolvePricePolicy(CustomerType type) {
        switch (type) {
            case STUDENT: return new StudentPricePolicy();
            case VIP: return new VipPricePolicy();
            default: return new NormalCustomerPricePolicy();
        }
    }

    public PaymentMethod resolvePaymentMethod(String methodCode) throws BookingException {
        if (methodCode == null) {
            throw new BookingException("Vui lòng chọn phương thức thanh toán!");
        }
        switch (methodCode.toUpperCase()) {
            case "BANK": return new BankTransferPayment();
            case "EWALLET": return new EWalletPayment();
            default: throw new BookingException("Phương thức thanh toán không hợp lệ! Hệ thống chỉ hỗ trợ VietQR hoặc Ví điện tử MoMo.");
        }
    }

    public Booking bookTickets(String customerName, String phone, String email, CustomerType customerType,
                               String schoolName, String studentId, String birthDate, String cccd,
                               String showtimeId, List<String> seatNumbers, String paymentCode,
                               String issuedBy, String ownerUsername) throws BookingException {
        if (ownerUsername == null || ownerUsername.trim().isEmpty()) {
            throw new BookingException("Vui lòng đăng nhập để đặt vé và thanh toán!");
        }
        Validator.validateNotEmpty(customerName, "Họ và tên khách hàng");
        Validator.validatePhone(phone);

        Showtime showtime = repository.findShowtimeById(showtimeId);
        if (showtime == null) {
            throw new BookingException("Suất chiếu không tồn tại trong hệ thống!");
        }

        Movie movie = showtime.getMovie();
        if (!movie.isShowing()) {
            throw new BookingException("Phim '" + movie.getTitle() + "' đã ngừng chiếu, không thể đặt vé!");
        }

        if (customerType == CustomerType.STUDENT) {
            Validator.validateStudentVerification(schoolName, studentId);
        }

        if ("T18".equalsIgnoreCase(movie.getAgeRating())) {
            Validator.validateAdultAge(birthDate, cccd);
        }

        if (seatNumbers == null || seatNumbers.isEmpty()) {
            throw new BookingException("Vui lòng chọn ít nhất 1 ghế ngồi!");
        }

        List<Seat> selectedSeats = new ArrayList<>();
        for (String num : seatNumbers) {
            Seat s = showtime.findSeatByNumber(num.trim());
            if (s == null) {
                throw new BookingException("Ghế '" + num + "' không tồn tại trong phòng chiếu!");
            }
            if (s.isBooked()) {
                throw new BookingException("Ghế '" + num + "' đã có người đặt trước!");
            }
            selectedSeats.add(s);
        }

        TicketPricePolicy pricePolicy = resolvePricePolicy(customerType);
        PaymentMethod payMethod = resolvePaymentMethod(paymentCode);

        String cleanOwner = ownerUsername.trim().toLowerCase();
        Customer buyer = new Customer("CUST-" + System.currentTimeMillis() % 10000, cleanOwner, "",
                customerName.trim(), phone.trim(), email == null ? "" : email.trim(), customerType);
        if (schoolName != null) buyer.setSchoolName(schoolName.trim());
        if (studentId != null) buyer.setStudentId(studentId.trim());
        if (cccd != null) buyer.setCccd(cccd.trim());

        String nowStr = LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss"));
        List<Ticket> createdTickets = new ArrayList<>();
        double totalAmount = 0;

        for (Seat s : selectedSeats) {
            double finalPrice = pricePolicy.calculatePrice(s);
            if (finalPrice <= 0) {
                throw new BookingException("Giá vé tính toán không hợp lệ (<= 0)!");
            }
            totalAmount += finalPrice;
            Ticket t = new Ticket(IdGenerator.generateTicketId(), buyer, movie, showtime, s,
                    finalPrice, PaymentStatus.PAID, payMethod.getMethodName(), issuedBy, nowStr);
            createdTickets.add(t);
        }

        if (!payMethod.pay(totalAmount)) {
            throw new BookingException("Thanh toán thất bại!");
        }

        for (Ticket t : createdTickets) {
            t.getSeat().setBooked(true);
            repository.saveTicket(t);
        }
        repository.saveAll();

        return new Booking(IdGenerator.generateBookingId(), buyer, showtime, createdTickets, totalAmount, nowStr);
    }

    public void posConfirmPayment(String ticketId) throws BookingException {
        Ticket t = repository.findTicketById(ticketId);
        if (t == null) {
            throw new BookingException("Không tìm thấy mã vé '" + ticketId + "'!");
        }
        t.setPaymentStatus(PaymentStatus.PAID);
        repository.saveAll();
    }

    public void posCheckIn(String ticketId) throws BookingException {
        Ticket t = repository.findTicketById(ticketId);
        if (t == null) {
            throw new BookingException("Không tìm thấy mã vé '" + ticketId + "'!");
        }
        if (t.getPaymentStatus() != PaymentStatus.PAID) {
            throw new BookingException("Vé '" + ticketId + "' chưa thanh toán, không thể Check-in!");
        }
        t.setCheckedIn(true);
        repository.saveAll();
    }

    public void deleteTicket(String ticketId) throws BookingException {
        boolean removed = repository.deleteTicketById(ticketId);
        if (!removed) {
            throw new BookingException("Không tìm thấy vé '" + ticketId + "' để xóa!");
        }
    }

    public Movie addMovie(String title, String genre, int duration, String age, boolean showing, String posterUrl, String director, String synopsis) throws BookingException {
        Validator.validateNotEmpty(title, "Tên phim");
        Validator.validateNotEmpty(genre, "Thể loại");
        String newId = IdGenerator.generateMovieId(repository.getMovies().size() + 1);
        while (repository.findMovieById(newId) != null) {
            newId = "MV" + (10 + (int) (Math.random() * 89));
        }
        String cleanDirector = (director == null || director.trim().isEmpty()) ? "Đạo diễn CineStudent" : director.trim();
        String cleanSynopsis = (synopsis == null || synopsis.trim().isEmpty()) ? "Phim mới được phát hành bởi Quản trị viên CineStudent." : synopsis.trim();
        Movie m = new Movie(newId, title.trim().toUpperCase(), genre.trim(), duration > 0 ? duration : 120,
                age, showing, posterUrl, cleanDirector, "Đang cập nhật",
                cleanSynopsis, "30/11/2026");
        repository.getMovies().add(0, m);

        repository.getShowtimes().add(0, new Showtime(newId + "-ST1", m, "CineStudent Hà Đông (ĐH Phenikaa)", "Cinema 01", "19:30", "21:30", 80000));
        repository.getShowtimes().add(1, new Showtime(newId + "-ST2", m, "CineStudent Cầu Giấy (ĐH Quốc Gia)", "Superplex 02", "20:15", "22:15", 80000));
        repository.saveAll();
        return m;
    }

    public Movie updateMovie(String movieId, String title, String genre, int duration, String age, boolean showing,
                             String director, String cast, String synopsis, String newPosterUrl) throws BookingException {
        Movie m = repository.findMovieById(movieId);
        if (m == null) throw new BookingException("Không tìm thấy phim cần chỉnh sửa!");
        Validator.validateNotEmpty(title, "Tên phim");
        Validator.validateNotEmpty(genre, "Thể loại");

        m.setTitle(title.trim().toUpperCase());
        m.setGenre(genre.trim());
        m.setDuration(duration > 0 ? duration : 120);
        m.setAgeRating(age);
        m.setShowing(showing);
        m.setDirector(director != null && !director.trim().isEmpty() ? director.trim() : "Đạo diễn CineStudent");
        m.setCast(cast != null && !cast.trim().isEmpty() ? cast.trim() : "Đang cập nhật");
        m.setSynopsis(synopsis != null && !synopsis.trim().isEmpty() ? synopsis.trim() : "Đang cập nhật thông tin phim.");
        if (newPosterUrl != null && !newPosterUrl.isEmpty()) {
            m.setPosterUrl(newPosterUrl);
        }
        repository.saveAll();
        return m;
    }

    public void toggleMovie(String movieId) throws BookingException {
        Movie m = repository.findMovieById(movieId);
        if (m == null) throw new BookingException("Không tìm thấy phim!");
        m.setShowing(!m.isShowing());
        repository.saveAll();
    }

    public void deleteMovie(String movieId) {
        repository.getMovies().removeIf(m -> m.getMovieId().equalsIgnoreCase(movieId));
        repository.getShowtimes().removeIf(s -> s.getMovie().getMovieId().equalsIgnoreCase(movieId));
        repository.saveAll();
    }

    public Showtime addShowtime(String movieId, String cinema, String room, String startTime, String endTime, double basePrice) throws BookingException {
        Movie m = repository.findMovieById(movieId);
        if (m == null) throw new BookingException("Phim không tồn tại!");
        Showtime st = new Showtime(IdGenerator.generateShowtimeId(movieId), m, cinema, room, startTime, endTime, basePrice);
        repository.getShowtimes().add(0, st);
        repository.saveAll();
        return st;
    }

    public void deleteShowtime(String showtimeId) {
        repository.getShowtimes().removeIf(s -> s.getShowtimeId().equalsIgnoreCase(showtimeId));
        repository.saveAll();
    }
}
