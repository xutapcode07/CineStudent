package policy;

import model.Seat;

public class StudentPricePolicy implements TicketPricePolicy {
    @Override
    public double calculatePrice(Seat seat) {
        // Ưu đãi Sinh viên: Giảm 25% trên giá vé (60k / 90k / 187.5k)
        return seat.getSeatType().getBaseTicketPrice() * 0.75;
    }

    @Override
    public String getPolicyName() {
        return "Ưu đãi Sinh viên (-25%)";
    }
}
