package learning.demo;
import java.util.Comparator;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;
@Service
public class LessonService {
    private final ConcurrentHashMap<Long, Lesson> lessons = new ConcurrentHashMap<>();
    private final AtomicLong sequence = new AtomicLong();
    public List<Lesson> list() {
        return lessons.values().stream().sorted(Comparator.comparingLong(Lesson::id)).toList();
    }
    public Lesson create(String title) {
        if (title == null || title.isBlank() || title.length() > 100) {
            throw new IllegalArgumentException("Title must contain 1–100 characters");
        }
        long id = sequence.incrementAndGet();
        Lesson lesson = new Lesson(id, title.trim(), false);
        lessons.put(id, lesson);
        return lesson;
    }
    public Lesson complete(long id) {
        return lessons.compute(id, (key, existing) -> {
            if (existing == null) throw new LessonNotFound(id);
            return new Lesson(existing.id(), existing.title(), true);
        });
    }
}
