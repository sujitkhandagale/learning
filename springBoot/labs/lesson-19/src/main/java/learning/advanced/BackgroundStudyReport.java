package learning.advanced;

import java.util.concurrent.CompletableFuture;
import org.springframework.scheduling.annotation.*;
import org.springframework.stereotype.Service;
@Service
public class BackgroundStudyReport {
    private final StudyLessonRepository lessons;
    public BackgroundStudyReport(StudyLessonRepository lessons) { this.lessons = lessons; }
    @Async("studyExecutor")
    public CompletableFuture<Long> countAsync() { return CompletableFuture.completedFuture(lessons.count()); }
    @Scheduled(fixedDelayString = "${study.report-delay-ms:60000}")
    public void logCount() { System.out.println("study.lesson_count=" + lessons.count()); }
}
