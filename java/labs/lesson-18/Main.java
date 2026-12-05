import java.util.concurrent.*;
public class Main {
    public static void main(String[] args) throws Exception {
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            Future<String> first = executor.submit(() -> { Thread.sleep(10); return "modules"; });
            Future<String> second = executor.submit(() -> "concurrency");
            System.out.println(first.get());
            System.out.println(second.get());
        }
    }
}
