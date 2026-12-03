package main;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import exception.BookingException;
import model.*;
import repository.CinemaRepository;
import service.BookingService;

import java.io.*;
import java.net.BindException;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

public class Main {
    private static CinemaRepository repository;
    private static BookingService bookingService;
    private static String webRootDir;

    public static void main(String[] args) throws IOException {
        webRootDir = resolveWebRoot();
        repository = new CinemaRepository();
        bookingService = new BookingService(repository);

        HttpServer server = null;
        int activePort = 8080;
        for (int p = 8080; p <= 8090; p++) {
            try {
                server = HttpServer.create(new InetSocketAddress(p), 0);
                activePort = p;
                break;
            } catch (BindException ignored) {
            }
        }
        if (server == null) {
            throw new IOException("Khong tim thay cong trong tu 8080 den 8090!");
        }

        // Static Web & Uploaded Images
        server.createContext("/", Main::handleStaticFiles);

        // REST APIs
        server.createContext("/api/state", Main::handleGetState);
        server.createContext("/api/auth/login", Main::handleLogin);
        server.createContext("/api/auth/register", Main::handleRegister);
        server.createContext("/api/customer/upgrade", Main::handleUpgrade);
        server.createContext("/api/book", Main::handleBook);
        server.createContext("/api/pos/pay", Main::handlePosPay);
        server.createContext("/api/pos/checkin", Main::handlePosCheckIn);
        server.createContext("/api/admin/movies/add", Main::handleAdminAddMovie);
        server.createContext("/api/admin/movies/update", Main::handleAdminUpdateMovie);
        server.createContext("/api/admin/movies/toggle", Main::handleAdminToggleMovie);
        server.createContext("/api/admin/movies/delete", Main::handleAdminDeleteMovie);
        server.createContext("/api/admin/showtimes/add", Main::handleAdminAddShowtime);
        server.createContext("/api/admin/showtimes/delete", Main::handleAdminDeleteShowtime);
        server.createContext("/api/admin/tickets/delete", Main::handleAdminDeleteTicket);
        server.createContext("/api/admin/reset", Main::handleAdminReset);

        server.setExecutor(null);
        server.start();

        System.out.println("==========================================================");
        System.out.println("  CINESTUDENT JAVA OOP + SQL SERVER DANG CHAY THANH CONG  ");
        System.out.println("  Web Root : " + new File(webRootDir).getAbsolutePath());
        System.out.println("  Truy cap : http://localhost:" + activePort);
        System.out.println("==========================================================");
    }

    private static String resolveWebRoot() {
        String[] candidates = {
            "web",
            "CineStudent-Java-OOP-SQL/web",
            "ST-Cinema-Java-OOP-SQL/web",
            "../web"
        };
        for (String c : candidates) {
            if (Files.exists(Paths.get(c, "index.html"))) {
                return c;
            }
        }
        return "web";
    }

    private static void handleStaticFiles(HttpExchange ex) throws IOException {
        String uriPath = ex.getRequestURI().getPath();
        if (uriPath.equals("/") || uriPath.isEmpty()) {
            uriPath = "/index.html";
        }
        Path filePath = Paths.get(webRootDir, uriPath.substring(1)).normalize();
        if (!Files.exists(filePath) || Files.isDirectory(filePath)) {
            String msg = "404 Not Found: " + filePath.toAbsolutePath();
            sendText(ex, 404, "text/plain; charset=UTF-8", msg);
            return;
        }
        String mime = "application/octet-stream";
        String lower = filePath.toString().toLowerCase();
        if (lower.endsWith(".html")) mime = "text/html; charset=UTF-8";
        else if (lower.endsWith(".css")) mime = "text/css; charset=UTF-8";
        else if (lower.endsWith(".js")) mime = "application/javascript; charset=UTF-8";
        else if (lower.endsWith(".png")) mime = "image/png";
        else if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) mime = "image/jpeg";
        else if (lower.endsWith(".webp")) mime = "image/webp";

        byte[] data = Files.readAllBytes(filePath);
        ex.getResponseHeaders().set("Content-Type", mime);
        ex.sendResponseHeaders(200, data.length);
        try (OutputStream os = ex.getResponseBody()) {
            os.write(data);
        }
    }

    private static void handleGetState(HttpExchange ex) throws IOException {
        StringBuilder sb = new StringBuilder("{");
        sb.append("\"movies\":[");
        List<Movie> movies = repository.getMovies();
        for (int i = 0; i < movies.size(); i++) {
            Movie m = movies.get(i);
            sb.append(String.format(
                    "{\"id\":\"%s\",\"rank\":%d,\"title\":\"%s\",\"genre\":\"%s\",\"duration\":%d,\"age\":\"%s\",\"showing\":%b,\"poster\":\"%s\",\"director\":\"%s\",\"cast\":\"%s\",\"synopsis\":\"%s\",\"releaseDate\":\"%s\"}",
                    esc(m.getMovieId()), i + 1, esc(m.getTitle()), esc(m.getGenre()), m.getDuration(),
                    esc(m.getAgeRating()), m.isShowing(), esc(m.getPosterUrl()), esc(m.getDirector()),
                    esc(m.getCast()), esc(m.getSynopsis()), esc(m.getReleaseDate())
            ));
            if (i < movies.size() - 1) sb.append(",");
        }
        sb.append("],");

        sb.append("\"showtimes\":[");
        List<Showtime> sts = repository.getShowtimes();
        for (int i = 0; i < sts.size(); i++) {
            Showtime s = sts.get(i);
            List<String> booked = new ArrayList<>();
            for (Seat seat : s.getSeats()) {
                if (seat.isBooked()) booked.add("\"" + esc(seat.getSeatNumber()) + "\"");
            }
            sb.append(String.format(
                    "{\"id\":\"%s\",\"movieId\":\"%s\",\"cinema\":\"%s\",\"room\":\"%s\",\"time\":\"%s - %s\",\"basePrice\":%.0f,\"totalSeats\":%d,\"bookedSeats\":[%s]}",
                    esc(s.getShowtimeId()), esc(s.getMovie().getMovieId()), esc(s.getCinemaName()),
                    esc(s.getRoomName()), esc(s.getStartTime()), esc(s.getEndTime()),
                    s.getBasePrice(), s.getSeats().size(), String.join(",", booked)
            ));
            if (i < sts.size() - 1) sb.append(",");
        }
        sb.append("],");

        Map<String, String> q = parseQueryStr(ex.getRequestURI().getRawQuery());
        String reqUser = q.getOrDefault("username", "").trim().toLowerCase();
        String reqRole = q.getOrDefault("role", "").trim().toUpperCase();

        List<Ticket> tks = new ArrayList<>();
        if ("ADMIN".equals(reqRole) || "STAFF".equals(reqRole)) {
            tks = repository.getTickets();
        } else if ("CUSTOMER".equals(reqRole) && !reqUser.isEmpty()) {
            Customer loggedCust = repository.getCustomers().get(reqUser);
            String loggedPhone = (loggedCust != null) ? loggedCust.getPhone() : "";
            for (Ticket t : repository.getTickets()) {
                String tUser = t.getCustomer().getUsername() == null ? "" : t.getCustomer().getUsername().trim().toLowerCase();
                String tPhone = t.getCustomer().getPhone() == null ? "" : t.getCustomer().getPhone().trim();
                if (tUser.equals(reqUser) || ("guest".equals(tUser) && !loggedPhone.isEmpty() && tPhone.equals(loggedPhone))) {
                    tks.add(t);
                }
            }
        }

        sb.append("\"tickets\":[");
        for (int i = 0; i < tks.size(); i++) {
            Ticket t = tks.get(i);
            sb.append(String.format(
                    "{\"ticketId\":\"%s\",\"customerUsername\":\"%s\",\"customerName\":\"%s\",\"phone\":\"%s\",\"email\":\"%s\",\"customerType\":\"%s\",\"schoolName\":\"%s\",\"studentId\":\"%s\",\"cccd\":\"%s\",\"movieTitle\":\"%s\",\"ageRating\":\"%s\",\"cinema\":\"%s\",\"room\":\"%s\",\"time\":\"%s\",\"seatCode\":\"%s\",\"seatType\":\"%s\",\"price\":%.0f,\"paymentMethod\":\"%s\",\"paymentStatus\":\"%s\",\"checkedIn\":%b,\"issuedBy\":\"%s\",\"createdAt\":\"%s\"}",
                    esc(t.getTicketId()), esc(t.getCustomer().getUsername()), esc(t.getCustomer().getFullName()), esc(t.getCustomer().getPhone()),
                    esc(t.getCustomer().getEmail()), esc(t.getCustomer().getCustomerType().getLabel()),
                    esc(t.getCustomer().getSchoolName()), esc(t.getCustomer().getStudentId()), esc(t.getCustomer().getCccd()),
                    esc(t.getMovie().getTitle()), esc(t.getMovie().getAgeRating()),
                    esc(t.getShowtime().getCinemaName()), esc(t.getShowtime().getRoomName()),
                    esc(t.getShowtime().getStartTime() + " - " + t.getShowtime().getEndTime()),
                    esc(t.getSeat().getSeatNumber()), esc(t.getSeat().getSeatType().name()), t.getFinalPrice(),
                    esc(t.getPaymentMethod()), esc(t.getPaymentStatus().name()), t.isCheckedIn(),
                    esc(t.getIssuedBy()), esc(t.getCreatedAt())
            ));
            if (i < tks.size() - 1) sb.append(",");
        }
        sb.append("]}");

        sendJson(ex, 200, sb.toString());
    }

    private static void handleLogin(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            User u = bookingService.login(p.get("username"), p.get("password"));
            if (u instanceof Staff) {
                Staff s = (Staff) u;
                sendJson(ex, 200, String.format(
                        "{\"success\":true,\"user\":{\"username\":\"%s\",\"fullName\":\"%s\",\"phone\":\"%s\",\"email\":\"%s\",\"role\":\"%s\",\"staffCode\":\"%s\",\"branch\":\"%s\"}}",
                        esc(s.getUsername()), esc(s.getFullName()), esc(s.getPhone()), esc(s.getEmail()),
                        s.getRole().name(), esc(s.getStaffCode()), esc(s.getBranch())
                ));
            } else {
                Customer c = (Customer) u;
                sendJson(ex, 200, String.format(
                        "{\"success\":true,\"user\":{\"username\":\"%s\",\"fullName\":\"%s\",\"phone\":\"%s\",\"email\":\"%s\",\"role\":\"CUSTOMER\",\"customerType\":\"%s\",\"schoolName\":\"%s\",\"studentId\":\"%s\",\"cccd\":\"%s\"}}",
                        esc(c.getUsername()), esc(c.getFullName()), esc(c.getPhone()), esc(c.getEmail()),
                        c.getCustomerType().name(), esc(c.getSchoolName()), esc(c.getStudentId()), esc(c.getCccd())
                ));
            }
        } catch (BookingException e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handleRegister(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            Customer c = bookingService.registerCustomer(
                    p.get("fullName"), p.get("username"), p.get("phone"), p.get("email"), p.get("password")
            );
            sendJson(ex, 200, String.format(
                    "{\"success\":true,\"user\":{\"username\":\"%s\",\"fullName\":\"%s\",\"phone\":\"%s\",\"email\":\"%s\",\"role\":\"CUSTOMER\",\"customerType\":\"NORMAL\",\"schoolName\":\"\",\"studentId\":\"\",\"cccd\":\"\"}}",
                    esc(c.getUsername()), esc(c.getFullName()), esc(c.getPhone()), esc(c.getEmail())
            ));
        } catch (BookingException e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handleUpgrade(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            CustomerType type = CustomerType.valueOf(p.getOrDefault("customerType", "VIP"));
            Customer c = bookingService.upgradeCustomerTier(
                    p.getOrDefault("username", ""), type, p.get("schoolName"), p.get("studentId")
            );
            sendJson(ex, 200, String.format(
                    "{\"success\":true,\"user\":{\"username\":\"%s\",\"fullName\":\"%s\",\"phone\":\"%s\",\"email\":\"%s\",\"role\":\"CUSTOMER\",\"customerType\":\"%s\",\"schoolName\":\"%s\",\"studentId\":\"%s\"}}",
                    esc(c.getUsername()), esc(c.getFullName()), esc(c.getPhone()), esc(c.getEmail()),
                    c.getCustomerType().name(), esc(c.getSchoolName()), esc(c.getStudentId())
            ));
        } catch (Exception e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handleBook(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            String ownerUsername = p.getOrDefault("username", "").trim();
            if (ownerUsername.isEmpty()) {
                sendJson(ex, 401, "{\"success\":false,\"error\":\"Vui lòng đăng nhập để đặt vé và thanh toán!\"}");
                return;
            }

            CustomerType cType = CustomerType.valueOf(p.getOrDefault("customerType", "NORMAL"));
            String seatsRaw = p.getOrDefault("seats", "");
            List<String> seatList = seatsRaw.isEmpty() ? Collections.emptyList() : Arrays.asList(seatsRaw.split(","));

            Booking booking = bookingService.bookTickets(
                    p.get("name"), p.get("phone"), p.get("email"), cType,
                    p.get("schoolName"), p.get("studentId"), p.get("birthDate"), p.get("cccd"),
                    p.get("showtimeId"), seatList, p.getOrDefault("payment", "BANK"),
                    p.getOrDefault("issuedBy", "Online Web"), ownerUsername
            );

            String codes = String.join(",", booking.getTickets().stream().map(Ticket::getTicketId).toArray(String[]::new));
            sendJson(ex, 200, String.format(
                    "{\"success\":true,\"ticketIds\":\"%s\",\"total\":%.0f}",
                    esc(codes), booking.getTotalAmount()
            ));
        } catch (Exception e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handlePosPay(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            bookingService.posConfirmPayment(p.get("ticketId"));
            sendJson(ex, 200, "{\"success\":true}");
        } catch (BookingException e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handlePosCheckIn(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            bookingService.posCheckIn(p.get("ticketId"));
            sendJson(ex, 200, "{\"success\":true}");
        } catch (BookingException e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handleAdminAddMovie(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            String posterUrl = repository.saveUploadedPoster(p.get("posterData"), webRootDir);
            int duration = Integer.parseInt(p.getOrDefault("duration", "120"));
            boolean showing = Boolean.parseBoolean(p.getOrDefault("showing", "true"));
            bookingService.addMovie(
                    p.get("title"), p.get("genre"), duration, p.getOrDefault("age", "P"), showing,
                    posterUrl, p.get("director"), p.get("synopsis")
            );
            sendJson(ex, 200, "{\"success\":true}");
        } catch (Exception e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handleAdminUpdateMovie(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            String posterData = p.get("posterData");
            String newPosterUrl = (posterData != null && posterData.startsWith("data:image/"))
                    ? repository.saveUploadedPoster(posterData, webRootDir)
                    : null;
            int duration = Integer.parseInt(p.getOrDefault("duration", "120"));
            boolean showing = Boolean.parseBoolean(p.getOrDefault("showing", "true"));
            bookingService.updateMovie(
                    p.get("movieId"), p.get("title"), p.get("genre"), duration,
                    p.getOrDefault("age", "P"), showing, p.get("director"), p.get("cast"), p.get("synopsis"), newPosterUrl
            );
            sendJson(ex, 200, "{\"success\":true}");
        } catch (Exception e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handleAdminToggleMovie(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            bookingService.toggleMovie(p.get("movieId"));
            sendJson(ex, 200, "{\"success\":true}");
        } catch (BookingException e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handleAdminDeleteMovie(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        bookingService.deleteMovie(p.get("movieId"));
        sendJson(ex, 200, "{\"success\":true}");
    }

    private static void handleAdminAddShowtime(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            double price = Double.parseDouble(p.getOrDefault("basePrice", "80000"));
            bookingService.addShowtime(p.get("movieId"), p.get("cinema"), p.get("room"), p.get("startTime"), p.get("endTime"), price);
            sendJson(ex, 200, "{\"success\":true}");
        } catch (Exception e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handleAdminDeleteShowtime(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        bookingService.deleteShowtime(p.get("showtimeId"));
        sendJson(ex, 200, "{\"success\":true}");
    }

    private static void handleAdminDeleteTicket(HttpExchange ex) throws IOException {
        Map<String, String> p = parseForm(ex);
        try {
            bookingService.deleteTicket(p.get("ticketId"));
            sendJson(ex, 200, "{\"success\":true}");
        } catch (BookingException e) {
            sendJson(ex, 400, "{\"success\":false,\"error\":\"" + esc(e.getMessage()) + "\"}");
        }
    }

    private static void handleAdminReset(HttpExchange ex) throws IOException {
        repository.resetToDefault();
        sendJson(ex, 200, "{\"success\":true}");
    }

    private static Map<String, String> parseForm(HttpExchange ex) throws IOException {
        String body = new String(ex.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
        return parseQueryStr(body);
    }

    private static Map<String, String> parseQueryStr(String raw) throws UnsupportedEncodingException {
        Map<String, String> map = new HashMap<>();
        if (raw == null || raw.isEmpty()) return map;
        for (String pair : raw.split("&")) {
            String[] kv = pair.split("=", 2);
            String k = URLDecoder.decode(kv[0], "UTF-8");
            String v = kv.length > 1 ? URLDecoder.decode(kv[1], "UTF-8") : "";
            map.put(k, v);
        }
        return map;
    }

    private static void sendJson(HttpExchange ex, int code, String json) throws IOException {
        sendText(ex, code, "application/json; charset=UTF-8", json);
    }

    private static void sendText(HttpExchange ex, int code, String contentType, String text) throws IOException {
        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
        ex.getResponseHeaders().set("Content-Type", contentType);
        ex.sendResponseHeaders(code, bytes.length);
        try (OutputStream os = ex.getResponseBody()) {
            os.write(bytes);
        }
    }

    private static String esc(String s) {
        if (s == null) return "";
        return s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", " ").replace("\r", " ");
    }
}
