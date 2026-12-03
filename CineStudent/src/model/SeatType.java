package model;

public enum SeatType {
    NORMAL("Ghế thường", 80000),
    VIP("Ghế VIP", 120000),
    COUPLE("Ghế đôi", 250000);

    private final String label;
    private final double baseTicketPrice;

    SeatType(String label, double baseTicketPrice) {
        this.label = label;
        this.baseTicketPrice = baseTicketPrice;
    }

    public String getLabel() {
        return label;
    }

    public double getBaseTicketPrice() {
        return baseTicketPrice;
    }
}
