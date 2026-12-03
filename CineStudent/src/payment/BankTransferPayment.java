package payment;

public class BankTransferPayment implements PaymentMethod {
    @Override
    public boolean pay(double amount) {
        return amount > 0;
    }

    @Override
    public String getMethodName() {
        return "Chuyển khoản VietQR (Vietcombank)";
    }

    @Override
    public String getAccountInfo() {
        return "Vietcombank - VU DUC TRUNG - 1046694211";
    }
}
