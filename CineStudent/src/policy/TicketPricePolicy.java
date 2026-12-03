package policy;

import model.Seat;

public interface TicketPricePolicy {
    double calculatePrice(Seat seat);
    String getPolicyName();
}
