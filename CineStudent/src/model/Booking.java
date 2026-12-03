package model;

import java.util.List;

public class Booking {
    private String bookingId;
    private Customer customer;
    private Showtime showtime;
    private List<Ticket> tickets;
    private double totalAmount;
    private String createdAt;

    public Booking(String bookingId, Customer customer, Showtime showtime, List<Ticket> tickets, double totalAmount, String createdAt) {
        this.bookingId = bookingId;
        this.customer = customer;
        this.showtime = showtime;
        this.tickets = tickets;
        this.totalAmount = totalAmount;
        this.createdAt = createdAt;
    }

    public String getBookingId() { return bookingId; }
    public Customer getCustomer() { return customer; }
    public Showtime getShowtime() { return showtime; }
    public List<Ticket> getTickets() { return tickets; }
    public double getTotalAmount() { return totalAmount; }
    public String getCreatedAt() { return createdAt; }
}
