package repository;

import model.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.*;
import java.util.*;

public class CinemaRepository {
    private static final String DATA_DIR = "data";
    private static final String MOVIES_FILE = "data/movies.dat";
    private static final String SHOWTIMES_FILE = "data/showtimes.dat";
    private static final String TICKETS_FILE = "data/tickets.dat";
    private static final String CUSTOMERS_FILE = "data/customers.dat";
    private static final String TICKET_CSV = "data/tickets_backup.csv";

    private final List<Movie> movies = new ArrayList<>();
    private final List<Showtime> showtimes = new ArrayList<>();
    private final List<Ticket> tickets = new ArrayList<>();
    private final List<CinemaRoom> rooms = new ArrayList<>();
    private final Map<String, Customer> customers = new LinkedHashMap<>();
    private final Map<String, Staff> staffs = new LinkedHashMap<>();

    public CinemaRepository() {
        new File(DATA_DIR).mkdirs();
        initRoomsAndStaffs();
        if (new File(MOVIES_FILE).exists()) {
            loadAllFromDisk();
            System.out.println("[Storage] Da nap du lieu da luu tu thu muc data/ (" + movies.size() + " phim, " + showtimes.size() + " suat chieu, " + tickets.size() + " ve).");
        } else {
            seedDefaultData();
            saveAll();
            System.out.println("[Storage] Khoi tao du lieu mac dinh ban dau va luu vao thu muc data/.");
        }
        trySyncSqlConnection();
    }

    private void trySyncSqlConnection() {
        try (Connection conn = DatabaseConfig.getConnection()) {
            System.out.println("[SQL] Ket noi MySQL cinestudent_db thanh cong!");
        } catch (Exception e) {
            System.out.println("[SQL] Loi chi tiet: " + e.getMessage()); // <--- Thêm dòng này
            System.out.println("[SQL] Chua bat MySQL -> Dang chay che do luu tru File I/O ben vung (data/*.dat).");
        }
    }

    private void initRoomsAndStaffs() {
        rooms.clear();
        rooms.add(new CinemaRoom("RM01", "Cinema 01", "CineStudent Hà Đông (ĐH Phenikaa)", 48));
        rooms.add(new CinemaRoom("RM02", "Superplex 02", "CineStudent Cầu Giấy (ĐH Quốc Gia)", 48));
        rooms.add(new CinemaRoom("RM03", "Sweetbox 03", "CineStudent Thanh Xuân (ĐH KHTN)", 48));

        staffs.clear();
        staffs.put("admin", new Staff("U-ADM01", "admin", "123456", "Vũ Đức Trung", "0369867688", "vuductrung1602@gmail.com",
                UserRole.ADMIN, "ADM-001", "Trụ sở chính CineStudent"));
        staffs.put("staff01", new Staff("U-STF01", "staff01", "123456", "Nguyễn Minh Anh", "0901112222", "staff01@cinestudent.vn",
                UserRole.STAFF, "NV-POS-01", "CineStudent Hà Đông"));
    }

    public void resetToDefault() {
        movies.clear();
        showtimes.clear();
        tickets.clear();
        customers.clear();
        initRoomsAndStaffs();
        seedDefaultData();
        saveAll();
    }

    private void seedDefaultData() {
        Customer sv01 = new Customer("U-SV01", "sv01", "123456", "Nguyễn Văn An", "0912345678", "an.sv@phenikaa-uni.edu.vn", CustomerType.STUDENT);
        sv01.setSchoolName("Đại học Phenikaa");
        sv01.setStudentId("22010456");
        sv01.setCccd("001205008899");
        customers.put("sv01", sv01);

        Customer vip01 = new Customer("U-VIP01", "vip01", "123456", "Trần Thị Bích", "0988777666", "bich.vip@gmail.com", CustomerType.VIP);
        vip01.setCccd("001300009911");
        customers.put("vip01", vip01);

        Movie m1 = new Movie("MV01", "LẬT MẶT 8: VÒNG TAY NẮNG", "Tâm lý, Gia đình", 135, "T13", true,
                "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80",
                "Lý Hải", "Đoàn Thế Vinh, Hồng Thu, NSƯT Kim Phương",
                "Câu chuyện xúc động về ước mơ âm nhạc của những người trẻ miền Trung và tình cảm gia đình.", "30/04/2026");

        Movie m2 = new Movie("MV02", "THÁM TỬ KIÊN: KỲ ÁN KHÔNG ĐẦU", "Trinh thám, Kinh dị", 128, "T16", true,
                "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=600&q=80",
                "Victor Vũ", "Quốc Huy, Đinh Ngọc Diệp, Quốc Anh",
                "Thám tử Kiên điều tra hàng loạt vụ mất tích bí ẩn tại ngôi làng cổ hẻo lánh.", "28/04/2026");

        Movie m3 = new Movie("MV03", "DORAEMON: NOBITA VÀ THẾ GIỚI TRONG TRANH", "Hoạt hình, Phiêu lưu", 105, "P", true,
                "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=600&q=80",
                "Yukiyo Teramoto", "Wasabi Mizuta, Megumi Ohara",
                "Nhóm bạn Nobita bước vào thế giới kỳ diệu bên trong những bức họa cổ điển châu Âu.", "23/05/2026");

        Movie m4 = new Movie("MV04", "BIỆT ĐỘI SẤM SÉT* (THUNDERBOLTS*)", "Hành động, Giả tưởng", 126, "T13", true,
                "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=600&q=80",
                "Jake Schreier", "Florence Pugh, Sebastian Stan, David Harbour",
                "Một nhóm phản anh hùng bất đắc dĩ hợp tác thực hiện nhiệm vụ tối mật nguy hiểm.", "02/05/2026");

        Movie m5 = new Movie("MV05", "NHIỆM VỤ BẤT KHẢ THI: NGHIỆP BÁO CUỐI CÙNG", "Hành động, Gián điệp", 150, "T16", true,
                "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=600&q=80",
                "Christopher McQuarrie", "Tom Cruise, Hayley Atwell",
                "Ethan Hunt đối mặt với trí tuệ nhân tạo Thực Thể đe dọa an ninh toàn cầu.", "21/05/2026");

        Movie m6 = new Movie("MV06", "CHUYỆN MA GIẢNG ĐƯỜNG - HỌC KỲ CUỐI (18+)", "Kinh dị, Hài hước", 112, "T18", true,
                "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
                "Banjong Pisanthanakun", "Dàn diễn viên trẻ Thái Lan",
                "Những lời đồn rùng rợn tại khu ký túc xá cũ trở thành sự thật khi nhóm sinh viên ở lại ôn thi qua đêm.", "15/05/2026");

        Movie m7 = new Movie("MV07", "ĐỊA ĐẠO: MẶT TRỜI TRONG BÓNG TỐI", "Lịch sử, Chiến tranh", 128, "T16", false,
                "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80",
                "Bùi Thạc Chuyên", "Thái Hòa, Quang Tuấn, Hồ Thu Anh",
                "Tái hiện cuộc chiến đấu kiên cường của đội du kích Củ Chi trong lòng đất năm 1967.", "04/04/2026");

        movies.addAll(Arrays.asList(m1, m2, m3, m4, m5, m6, m7));

        String c1 = "CineStudent Hà Đông (ĐH Phenikaa)";
        String c2 = "CineStudent Cầu Giấy (ĐH Quốc Gia)";
        String c3 = "CineStudent Thanh Xuân (ĐH KHTN)";

        for (Movie m : movies) {
            showtimes.add(new Showtime(m.getMovieId() + "-ST1", m, c1, "Cinema 01", "17:30", "19:45", 80000));
            showtimes.add(new Showtime(m.getMovieId() + "-ST2", m, c1, "Superplex 02", "20:00", "22:15", 80000));
            showtimes.add(new Showtime(m.getMovieId() + "-ST3", m, c2, "Cinema 01", "18:15", "20:30", 80000));
            showtimes.add(new Showtime(m.getMovieId() + "-ST4", m, c3, "Sweetbox 03", "19:00", "21:15", 80000));
        }

        Showtime st1 = findShowtimeById("MV01-ST1");
        if (st1 != null) {
            st1.findSeatByNumber("C3").setBooked(true);
            Ticket t1 = new Ticket("CS-8921AF", sv01, m1, st1, st1.findSeatByNumber("C3"),
                    90000, PaymentStatus.PAID, "Chuyển khoản VietQR (Vietcombank)", "Online Web", "30/11/2026 14:20");
            tickets.add(t1);
        }
    }

    // =========================================================================
    // FULL FILE I/O PERSISTENCE (LƯU & NẠP TOÀN BỘ PHIM, SUẤT CHIẾU, VÉ, KHÁCH)
    // =========================================================================
    public synchronized void saveAll() {
        saveMoviesToDisk();
        saveShowtimesToDisk();
        saveCustomersToDisk();
        saveTicketsToDiskAndCsv();
    }

    private String clean(String s) {
        if (s == null) return "";
        return s.replace("|", "/").replace("\n", " ").replace("\r", " ").trim();
    }

    private void saveMoviesToDisk() {
        try (PrintWriter pw = new PrintWriter(new OutputStreamWriter(new FileOutputStream(MOVIES_FILE), StandardCharsets.UTF_8))) {
            for (Movie m : movies) {
                pw.println(String.join("|",
                        clean(m.getMovieId()),
                        clean(m.getTitle()),
                        clean(m.getGenre()),
                        String.valueOf(m.getDuration()),
                        clean(m.getAgeRating()),
                        String.valueOf(m.isShowing()),
                        clean(m.getPosterUrl()),
                        clean(m.getDirector()),
                        clean(m.getCast()),
                        clean(m.getSynopsis()),
                        clean(m.getReleaseDate())
                ));
            }
        } catch (IOException e) {
            System.err.println("[Storage] Loi luu movies.dat: " + e.getMessage());
        }
    }

    private void saveShowtimesToDisk() {
        try (PrintWriter pw = new PrintWriter(new OutputStreamWriter(new FileOutputStream(SHOWTIMES_FILE), StandardCharsets.UTF_8))) {
            for (Showtime s : showtimes) {
                List<String> booked = new ArrayList<>();
                for (Seat seat : s.getSeats()) {
                    if (seat.isBooked()) booked.add(seat.getSeatNumber());
                }
                pw.println(String.join("|",
                        clean(s.getShowtimeId()),
                        clean(s.getMovie().getMovieId()),
                        clean(s.getCinemaName()),
                        clean(s.getRoomName()),
                        clean(s.getStartTime()),
                        clean(s.getEndTime()),
                        String.valueOf(s.getBasePrice()),
                        String.join(",", booked)
                ));
            }
        } catch (IOException e) {
            System.err.println("[Storage] Loi luu showtimes.dat: " + e.getMessage());
        }
    }

    private void saveCustomersToDisk() {
        try (PrintWriter pw = new PrintWriter(new OutputStreamWriter(new FileOutputStream(CUSTOMERS_FILE), StandardCharsets.UTF_8))) {
            for (Customer c : customers.values()) {
                pw.println(String.join("|",
                        clean(c.getId()),
                        clean(c.getUsername()),
                        clean(c.getPassword()),
                        clean(c.getFullName()),
                        clean(c.getPhone()),
                        clean(c.getEmail()),
                        c.getCustomerType().name(),
                        clean(c.getSchoolName()),
                        clean(c.getStudentId()),
                        clean(c.getCccd())
                ));
            }
        } catch (IOException e) {
            System.err.println("[Storage] Loi luu customers.dat: " + e.getMessage());
        }
    }

    private void saveTicketsToDiskAndCsv() {
        try (PrintWriter pw = new PrintWriter(new OutputStreamWriter(new FileOutputStream(TICKETS_FILE), StandardCharsets.UTF_8));
             PrintWriter csv = new PrintWriter(new OutputStreamWriter(new FileOutputStream(TICKET_CSV), StandardCharsets.UTF_8))) {
            csv.println("TicketID,CustomerName,Phone,MovieTitle,ShowtimeID,SeatCode,FinalPrice,Status,PaymentMethod,CheckedIn");
            for (Ticket t : tickets) {
                pw.println(String.join("|",
                        clean(t.getTicketId()),
                        clean(t.getCustomer().getFullName()),
                        clean(t.getCustomer().getPhone()),
                        clean(t.getCustomer().getEmail()),
                        t.getCustomer().getCustomerType().name(),
                        clean(t.getCustomer().getSchoolName()),
                        clean(t.getCustomer().getStudentId()),
                        clean(t.getCustomer().getCccd()),
                        clean(t.getMovie().getMovieId()),
                        clean(t.getShowtime().getShowtimeId()),
                        clean(t.getSeat().getSeatNumber()),
                        String.valueOf(t.getFinalPrice()),
                        t.getPaymentStatus().name(),
                        clean(t.getPaymentMethod()),
                        String.valueOf(t.isCheckedIn()),
                        clean(t.getIssuedBy()),
                        clean(t.getCreatedAt())
                ));

                csv.printf("%s,%s,%s,%s,%s,%s,%.0f,%s,%s,%b%n",
                        clean(t.getTicketId()), clean(t.getCustomer().getFullName()), clean(t.getCustomer().getPhone()),
                        clean(t.getMovie().getTitle()), clean(t.getShowtime().getShowtimeId()), clean(t.getSeat().getSeatNumber()),
                        t.getFinalPrice(), t.getPaymentStatus().name(), clean(t.getPaymentMethod()), t.isCheckedIn());
            }
        } catch (IOException e) {
            System.err.println("[Storage] Loi luu tickets.dat: " + e.getMessage());
        }
    }

    private void loadAllFromDisk() {
        movies.clear();
        showtimes.clear();
        tickets.clear();
        customers.clear();

        // 1. Load Customers
        File cf = new File(CUSTOMERS_FILE);
        if (cf.exists()) {
            try (BufferedReader br = new BufferedReader(new InputStreamReader(new FileInputStream(cf), StandardCharsets.UTF_8))) {
                String line;
                while ((line = br.readLine()) != null) {
                    String[] p = line.split("\\|", -1);
                    if (p.length >= 10) {
                        Customer c = new Customer(p[0], p[1], p[2], p[3], p[4], p[5], CustomerType.valueOf(p[6]));
                        c.setSchoolName(p[7]);
                        c.setStudentId(p[8]);
                        c.setCccd(p[9]);
                        customers.put(c.getUsername().toLowerCase(), c);
                    }
                }
            } catch (Exception e) {
                System.err.println("[Storage] Loi doc customers.dat: " + e.getMessage());
            }
        }

        // 2. Load Movies
        File mf = new File(MOVIES_FILE);
        if (mf.exists()) {
            try (BufferedReader br = new BufferedReader(new InputStreamReader(new FileInputStream(mf), StandardCharsets.UTF_8))) {
                String line;
                while ((line = br.readLine()) != null) {
                    String[] p = line.split("\\|", -1);
                    if (p.length >= 11) {
                        movies.add(new Movie(p[0], p[1], p[2], Integer.parseInt(p[3]), p[4],
                                Boolean.parseBoolean(p[5]), p[6], p[7], p[8], p[9], p[10]));
                    }
                }
            } catch (Exception e) {
                System.err.println("[Storage] Loi doc movies.dat: " + e.getMessage());
            }
        }

        // 3. Load Showtimes & Booked Seats
        File sf = new File(SHOWTIMES_FILE);
        if (sf.exists()) {
            try (BufferedReader br = new BufferedReader(new InputStreamReader(new FileInputStream(sf), StandardCharsets.UTF_8))) {
                String line;
                while ((line = br.readLine()) != null) {
                    String[] p = line.split("\\|", -1);
                    if (p.length >= 8) {
                        Movie m = findMovieById(p[1]);
                        if (m != null) {
                            Showtime st = new Showtime(p[0], m, p[2], p[3], p[4], p[5], Double.parseDouble(p[6]));
                            if (!p[7].isEmpty()) {
                                for (String seatCode : p[7].split(",")) {
                                    Seat s = st.findSeatByNumber(seatCode);
                                    if (s != null) s.setBooked(true);
                                }
                            }
                            showtimes.add(st);
                        }
                    }
                }
            } catch (Exception e) {
                System.err.println("[Storage] Loi doc showtimes.dat: " + e.getMessage());
            }
        }

        // 4. Load Tickets
        File tf = new File(TICKETS_FILE);
        if (tf.exists()) {
            try (BufferedReader br = new BufferedReader(new InputStreamReader(new FileInputStream(tf), StandardCharsets.UTF_8))) {
                String line;
                while ((line = br.readLine()) != null) {
                    String[] p = line.split("\\|", -1);
                    if (p.length >= 17) {
                        Movie m = findMovieById(p[8]);
                        Showtime st = findShowtimeById(p[9]);
                        if (m != null && st != null) {
                            Seat seat = st.findSeatByNumber(p[10]);
                            if (seat != null) {
                                seat.setBooked(true);
                                Customer buyer = new Customer("CUST-LOAD", "guest", "", p[1], p[2], p[3], CustomerType.valueOf(p[4]));
                                buyer.setSchoolName(p[5]);
                                buyer.setStudentId(p[6]);
                                buyer.setCccd(p[7]);
                                Ticket t = new Ticket(p[0], buyer, m, st, seat, Double.parseDouble(p[11]),
                                        PaymentStatus.valueOf(p[12]), p[13], p[15], p[16]);
                                t.setCheckedIn(Boolean.parseBoolean(p[14]));
                                tickets.add(t);
                            }
                        }
                    }
                }
            } catch (Exception e) {
                System.err.println("[Storage] Loi doc tickets.dat: " + e.getMessage());
            }
        }
    }

    public String saveUploadedPoster(String base64DataUrl, String webRootPath) {
        if (base64DataUrl == null || !base64DataUrl.startsWith("data:image/")) {
            return "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=600&q=80";
        }
        try {
            int commaIdx = base64DataUrl.indexOf(',');
            String header = base64DataUrl.substring(0, commaIdx);
            String base64 = base64DataUrl.substring(commaIdx + 1);
            String ext = header.contains("png") ? "png" : (header.contains("webp") ? "webp" : "jpg");

            byte[] bytes = Base64.getDecoder().decode(base64);
            Path uploadDir = Paths.get(webRootPath, "uploads");
            Files.createDirectories(uploadDir);

            String fileName = "poster_" + System.currentTimeMillis() + "." + ext;
            Files.write(uploadDir.resolve(fileName), bytes);
            return "uploads/" + fileName;
        } catch (Exception e) {
            System.err.println("[Upload] Loi luu anh poster: " + e.getMessage());
            return "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=600&q=80";
        }
    }

    public void saveTicket(Ticket t) {
        tickets.add(0, t);
        saveAll();

        String sql = "INSERT IGNORE INTO tickets (ticket_id, customer_name, phone, email, customer_type, school_name, student_id, cccd, movie_title, cinema_name, room_name, show_time, seat_code, seat_type, final_price, payment_method, payment_status, checked_in, issued_by, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)";
        try (Connection conn = DatabaseConfig.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, t.getTicketId());
            ps.setString(2, t.getCustomer().getFullName());
            ps.setString(3, t.getCustomer().getPhone());
            ps.setString(4, t.getCustomer().getEmail());
            ps.setString(5, t.getCustomer().getCustomerType().getLabel());
            ps.setString(6, t.getCustomer().getSchoolName());
            ps.setString(7, t.getCustomer().getStudentId());
            ps.setString(8, t.getCustomer().getCccd());
            ps.setString(9, t.getMovie().getTitle());
            ps.setString(10, t.getShowtime().getCinemaName());
            ps.setString(11, t.getShowtime().getRoomName());
            ps.setString(12, t.getShowtime().getStartTime() + " - " + t.getShowtime().getEndTime());
            ps.setString(13, t.getSeat().getSeatNumber());
            ps.setString(14, t.getSeat().getSeatType().name());
            ps.setDouble(15, t.getFinalPrice());
            ps.setString(16, t.getPaymentMethod());
            ps.setString(17, t.getPaymentStatus().name());
            ps.setBoolean(18, t.isCheckedIn());
            ps.setString(19, t.getIssuedBy());
            ps.setString(20, t.getCreatedAt());
            ps.executeUpdate();
        } catch (Exception ignored) {
        }
    }

    public boolean deleteTicketById(String ticketId) {
        Ticket target = findTicketById(ticketId);
        if (target == null) return false;
        // Mở lại ghế trống khi xóa vé
        target.getSeat().setBooked(false);
        tickets.remove(target);
        saveAll();

        try (Connection conn = DatabaseConfig.getConnection();
             PreparedStatement ps = conn.prepareStatement("DELETE FROM tickets WHERE ticket_id = ?")) {
            ps.setString(1, ticketId);
            ps.executeUpdate();
        } catch (Exception ignored) {
        }
        return true;
    }

    public List<Movie> getMovies() { return movies; }
    public List<Showtime> getShowtimes() { return showtimes; }
    public List<Ticket> getTickets() { return tickets; }
    public List<CinemaRoom> getRooms() { return rooms; }
    public Map<String, Customer> getCustomers() { return customers; }
    public Map<String, Staff> getStaffs() { return staffs; }

    public Movie findMovieById(String id) {
        for (Movie m : movies) {
            if (m.getMovieId().equalsIgnoreCase(id)) return m;
        }
        return null;
    }

    public Showtime findShowtimeById(String id) {
        for (Showtime s : showtimes) {
            if (s.getShowtimeId().equalsIgnoreCase(id)) return s;
        }
        return null;
    }

    public Ticket findTicketById(String id) {
        for (Ticket t : tickets) {
            if (t.getTicketId().equalsIgnoreCase(id)) return t;
        }
        return null;
    }
}
