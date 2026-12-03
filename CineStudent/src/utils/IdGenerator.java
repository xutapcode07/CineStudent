package utils;

import java.util.UUID;

public class IdGenerator {
    public static String generateTicketId() {
        return "CS-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
    }

    public static String generateBookingId() {
        return "BK-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
    }

    public static String generatePaymentId() {
        return "PAY-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
    }

    public static String generateMovieId(int nextNum) {
        return String.format("MV%02d", nextNum);
    }

    public static String generateShowtimeId(String movieId) {
        return movieId + "-ST" + (100 + (int) (Math.random() * 900));
    }
}
