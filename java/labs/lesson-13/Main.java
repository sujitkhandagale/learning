import java.util.*;
import java.util.stream.Collectors;
public class Main {
    record Lesson(String category, int minutes) {}
    public static void main(String[] args) {
        var lessons = List.of(new Lesson("java", 20), new Lesson("java", 30), new Lesson("web", 15));
        var totals = lessons.stream().collect(Collectors.groupingBy(
            Lesson::category, TreeMap::new, Collectors.summingInt(Lesson::minutes)));
        String first = lessons.stream().filter(l -> l.minutes() > 60)
            .map(Lesson::category).findFirst().orElse("none");
        System.out.println(totals);
        System.out.println(first);
    }
}
