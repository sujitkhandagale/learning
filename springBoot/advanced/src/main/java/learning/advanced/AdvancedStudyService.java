package learning.advanced;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service
public class AdvancedStudyService {
    private final StudyLessonRepository lessons;
    private final OutboxRepository outbox;
    private final ApplicationEventPublisher events;
    public AdvancedStudyService(StudyLessonRepository lessons, OutboxRepository outbox, ApplicationEventPublisher events) {
        this.lessons = lessons; this.outbox = outbox; this.events = events;
    }
    @Transactional
    public LessonView create(String title) {
        if (title == null || title.isBlank() || title.length() > 100) throw new IllegalArgumentException("Invalid title");
        var lesson = lessons.save(new StudyLessonEntity(title.trim()));
        outbox.save(new OutboxEventEntity(lesson.getId(), "lesson.created"));
        events.publishEvent(new LessonCreated(lesson.getId()));
        return LessonView.from(lesson);
    }
    @Transactional
    public LessonView complete(long id) {
        var lesson = lessons.findById(id).orElseThrow(() -> new LessonMissing(id));
        lesson.complete();
        lessons.flush();
        return LessonView.from(lesson);
    }
    @Transactional(readOnly = true)
    public LessonView get(long id) { return LessonView.from(lessons.findById(id).orElseThrow(() -> new LessonMissing(id))); }
}
