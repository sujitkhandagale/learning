import java.nio.charset.StandardCharsets;
import java.nio.file.*;
public class Main {
    public static void main(String[] args) throws Exception {
        Path file = Files.createTempFile("lessons-", ".txt");
        try {
            Files.writeString(file, "Modules\nStreams\n", StandardCharsets.UTF_8);
            try (var lines = Files.lines(file, StandardCharsets.UTF_8)) {
                System.out.println(lines.filter(s -> !s.isBlank()).count());
            }
        } finally {
            Files.deleteIfExists(file);
        }
    }
}
