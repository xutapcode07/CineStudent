package model;

public class Payment {
    private String paymentId;
    private String bookingId;
    private double amount;
    private String methodName;
    private PaymentStatus status;
    private String paidAt;

    public Payment(String paymentId, String bookingId, double amount, String methodName, PaymentStatus status, String paidAt) {
        this.paymentId = paymentId;
        this.bookingId = bookingId;
        this.amount = amount;
        this.methodName = methodName;
        this.status = status;
        this.paidAt = paidAt;
    }

    public String getPaymentId() { return paymentId; }
    public String getBookingId() { return bookingId; }
    public double getAmount() { return amount; }
    public String getMethodName() { return methodName; }
    public PaymentStatus getStatus() { return status; }
    public String getPaidAt() { return paidAt; }
}
