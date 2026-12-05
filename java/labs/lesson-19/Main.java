import java.util.concurrent.*;
public class Main {
    public static void main(String[] args) {
        try (var executor = Executors.newFixedThreadPool(2)) {
            var lessons = CompletableFuture.supplyAsync(() -> 24, executor);
            var completed = CompletableFuture.supplyAsync(() -> 6, executor);
            String report = completed.thenCombine(lessons,
                (done, total) -> done + "/" + total).orTimeout(1, TimeUnit.SECONDS).join();
            System.out.println(report);
        }
    }
}
