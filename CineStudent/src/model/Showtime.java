package model;

import java.util.ArrayList;
import java.util.List;

public class Showtime {
    private String showtimeId;
    private Movie movie;
    private String cinemaName;
    private String roomName;
    private String startTime;
    private String endTime;
    private double basePrice;
    private List<Seat> seats;

    public Showtime(String showtimeId, Movie movie, String cinemaName, String roomName, String startTime, String endTime, double basePrice) {
        this.showtimeId = showtimeId;
        this.movie = movie;
        this.cinemaName = cinemaName;
        this.roomName = roomName;
        this.startTime = startTime;
        this.endTime = endTime;
        this.basePrice = basePrice;
        this.seats = new ArrayList<>();
        initSeats();
    }

    // Sơ đồ chuẩn:
    // - Hàng A, B: Ghế thường (80.000đ)
    // - Hàng C, D, E: Khu trung tâm (cột 3..6) Ghế VIP (120.000đ), hai bên Ghế thường (80.000đ)
    // - Hàng F, G (2 hàng cao nhất): Gộp 2 ghế thành 1 ghế đôi lớn (250.000đ): F1-2, F3-4, F5-6, F7-8
    private void initSeats() {
        String[] normalVipRows = {"A", "B", "C", "D", "E"};
        for (int r = 0; r < normalVipRows.length; r++) {
            for (int c = 1; c <= 8; c++) {
                String code = normalVipRows[r] + c;
                SeatType type = SeatType.NORMAL;
                if (r >= 2 && c >= 3 && c <= 6) {
                    type = SeatType.VIP;
                }
                seats.add(new Seat(showtimeId + "-" + code, code, type, false));
            }
        }

        String[] coupleRows = {"F", "G"};
        String[] couplePairs = {"1-2", "3-4", "5-6", "7-8"};
        for (String row : coupleRows) {
            for (String pair : couplePairs) {
                String code = row + pair;
                seats.add(new Seat(showtimeId + "-" + code, code, SeatType.COUPLE, false));
            }
        }
    }

    public Seat findSeatByNumber(String seatNumber) {
        for (Seat s : seats) {
            if (s.getSeatNumber().equalsIgnoreCase(seatNumber)) {
                return s;
            }
        }
        return null;
    }

    public int getAvailableCount() {
        int count = 0;
        for (Seat s : seats) {
            if (!s.isBooked()) count++;
        }
        return count;
    }

    public String getShowtimeId() { return showtimeId; }
    public Movie getMovie() { return movie; }
    public String getCinemaName() { return cinemaName; }
    public String getRoomName() { return roomName; }
    public String getStartTime() { return startTime; }
    public String getEndTime() { return endTime; }
    public double getBasePrice() { return basePrice; }
    public List<Seat> getSeats() { return seats; }
}
