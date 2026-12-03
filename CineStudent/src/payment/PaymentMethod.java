package payment;

public interface PaymentMethod {
    boolean pay(double amount);
    String getMethodName();
    String getAccountInfo();
}
