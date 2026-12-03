package model;

public class Ticket {
    private String ticketId;
    private Customer customer;
    private Movie movie;
    private Showtime showtime;
    private Seat seat;
    private double finalPrice;
    private PaymentStatus paymentStatus;
    private String paymentMethod;
    private boolean checkedIn;
    private String issuedBy;
    private String createdAt;

    public Ticket(String ticketId, Customer customer, Movie movie, Showtime showtime, Seat seat,
                  double finalPrice, PaymentStatus paymentStatus, String paymentMethod, String issuedBy, String createdAt) {
        this.ticketId = ticketId;
        this.customer = customer;
        this.movie = movie;
        this.showtime = showtime;
        this.seat = seat;
        this.finalPrice = finalPrice;
        this.paymentStatus = paymentStatus;
        this.paymentMethod = paymentMethod;
        this.checkedIn = false;
        this.issuedBy = issuedBy;
        this.createdAt = createdAt;
    }

    public String getTicketId() { return ticketId; }
    public Customer getCustomer() { return customer; }
    public Movie getMovie() { return movie; }
    public Showtime getShowtime() { return showtime; }
    public Seat getSeat() { return seat; }
    public double getFinalPrice() { return finalPrice; }
    public PaymentStatus getPaymentStatus() { return paymentStatus; }
    public void setPaymentStatus(PaymentStatus paymentStatus) { this.paymentStatus = paymentStatus; }
    public String getPaymentMethod() { return paymentMethod; }
    public boolean isCheckedIn() { return checkedIn; }
    public void setCheckedIn(boolean checkedIn) { this.checkedIn = checkedIn; }
    public String getIssuedBy() { return issuedBy; }
    public String getCreatedAt() { return createdAt; }
}
