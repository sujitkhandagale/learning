import java.util.*;
public class Main {
    record Lesson(String title, int minutes) {}
    public static void main(String[] args) {
        Set<String> tags = new LinkedHashSet<>(List.of("java", "web", "java"));
        Map<String, Integer> totals = new HashMap<>();
        for (String tag : List.of("java", "web", "java")) totals.merge(tag, 1, Integer::sum);
        List<Lesson> lessons = new ArrayList<>(List.of(new Lesson("Files", 30), new Lesson("Maps", 20)));
        lessons.sort(Comparator.comparingInt(Lesson::minutes).thenComparing(Lesson::title));
        System.out.println(tags);
        System.out.println(totals.get("java"));
        System.out.println(lessons.get(0).title());
    }
}
