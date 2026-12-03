package model;

public class Seat {
    private String seatId;
    private String seatNumber;
    private SeatType seatType;
    private boolean booked;

    public Seat(String seatId, String seatNumber, SeatType seatType, boolean booked) {
        this.seatId = seatId;
        this.seatNumber = seatNumber;
        this.seatType = seatType;
        this.booked = booked;
    }

    public String getSeatId() { return seatId; }
    public String getSeatNumber() { return seatNumber; }
    public SeatType getSeatType() { return seatType; }
    public boolean isBooked() { return booked; }
    public void setBooked(boolean booked) { this.booked = booked; }
}
