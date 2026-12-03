package payment;

public class EWalletPayment implements PaymentMethod {
    @Override
    public boolean pay(double amount) {
        return amount > 0;
    }

    @Override
    public String getMethodName() {
        return "Ví điện tử MoMo";
    }

    @Override
    public String getAccountInfo() {
        return "MoMo - VU DUC TRUNG - PSP2633417600000235";
    }
}
