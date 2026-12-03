package policy;

import model.Seat;

public class VipPricePolicy implements TicketPricePolicy {
    @Override
    public double calculatePrice(Seat seat) {
        // Ưu đãi Thành viên VIP: Giảm 35% tổng hóa đơn (52k / 78k / 162.5k)
        return seat.getSeatType().getBaseTicketPrice() * 0.65;
    }

    @Override
    public String getPolicyName() {
        return "Ưu đãi Thành viên VIP (-35%)";
    }
}
