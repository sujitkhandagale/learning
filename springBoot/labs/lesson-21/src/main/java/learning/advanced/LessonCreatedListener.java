package learning.advanced;

import org.springframework.stereotype.Component;
import org.springframework.transaction.event.*;
@Component
public class LessonCreatedListener {
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void created(LessonCreated event) { System.out.println("study.lesson_created=" + event.lessonId()); }
}
