import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;
public class Main {
    public static void main(String[] args) throws Exception {
        AtomicInteger count = new AtomicInteger();
        try (var executor = Executors.newFixedThreadPool(4)) {
            for (int i = 0; i < 1000; i++) executor.submit(count::incrementAndGet);
        }
        System.out.println(count.get());
    }
}
