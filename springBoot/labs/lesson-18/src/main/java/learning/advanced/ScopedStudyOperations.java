package learning.advanced;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
@Service
public class ScopedStudyOperations {
    private final AdvancedStudyService service;
    public ScopedStudyOperations(AdvancedStudyService service) { this.service = service; }
    @PreAuthorize("hasAuthority('SCOPE_lessons.write')")
    public LessonView complete(long id) { return service.complete(id); }
}
