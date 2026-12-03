package policy;

import model.Seat;

public class NormalCustomerPricePolicy implements TicketPricePolicy {
    @Override
    public double calculatePrice(Seat seat) {
        // Khách thường: Thường 80.000đ | VIP 120.000đ | Đôi 250.000đ
        return seat.getSeatType().getBaseTicketPrice();
    }

    @Override
    public String getPolicyName() {
        return "Giá chuẩn (Khách thường)";
    }
}
