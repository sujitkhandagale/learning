import java.time.*;
import java.time.format.DateTimeFormatter;
import java.util.regex.Pattern;
public class Main {
    public static void main(String[] args) {
        Instant start = Instant.parse("2026-01-01T00:00:00Z");
        var local = start.atZone(ZoneId.of("Asia/Kolkata"));
        System.out.println(local.format(DateTimeFormatter.ofPattern("uuuu-MM-dd HH:mm")));
        var slug = Pattern.compile("[a-z][a-z0-9-]{2,30}");
        System.out.println(slug.matcher("java-modules").matches());
    }
}
