package learning.advanced;

import org.springframework.cache.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service
public class CachedLessonTitles {
    private final StudyLessonRepository lessons;
    public CachedLessonTitles(StudyLessonRepository lessons) { this.lessons = lessons; }
    @Cacheable(cacheNames = "lessonTitles", key = "#id")
    @Transactional(readOnly = true)
    public String title(long id) { return lessons.findById(id).orElseThrow(() -> new LessonMissing(id)).getTitle(); }
    @CacheEvict(cacheNames = "lessonTitles", key = "#id")
    public void forget(long id) {}
}
