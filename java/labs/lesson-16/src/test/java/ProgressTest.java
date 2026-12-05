import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class ProgressTest {
    int percent(int done, int total) {
        if (total < 1 || done < 0 || done > total) throw new IllegalArgumentException();
        return (int) Math.round(done * 100.0 / total);
    }
    @Test void roundsFractionalProgress() { assertEquals(38, percent(3, 8)); }
    @Test void rejectsImpossibleCounts() {
        assertThrows(IllegalArgumentException.class, () -> percent(9, 8));
    }
}
