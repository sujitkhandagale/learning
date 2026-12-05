import java.math.*;
public class Main {
    enum Status { PLANNED, ACTIVE, COMPLETE }
    record Budget(BigDecimal amount, Status status) {
        Budget {
            if (amount.signum() < 0) throw new IllegalArgumentException("Negative budget");
        }
    }
    public static void main(String[] args) {
        var amount = new BigDecimal("0.10").add(new BigDecimal("0.20"));
        var budget = new Budget(amount.setScale(2, RoundingMode.HALF_UP), Status.PLANNED);
        System.out.println(budget.amount().toPlainString());
        System.out.println(budget.status());
    }
}
