package learning;

import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Topic> topics = List.of(
            new Topic("Variables", true),
            new Topic("Modules", false),
            new Topic("Collections", true)
        );
        long done = topics.stream().filter(Topic::complete).count();
        for (Topic topic : topics) {
            System.out.println((topic.complete() ? "[x] " : "[ ] ") + topic.title());
        }
        System.out.println(done + "/" + topics.size() + " complete");
    }
}
