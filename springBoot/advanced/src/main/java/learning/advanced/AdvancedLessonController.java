package learning.advanced;

import java.util.List;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
@RestController
@RequestMapping("/advanced/lessons")
public class AdvancedLessonController {
    public record CreateLesson(@NotBlank @Size(max = 100) String title) {}
    public record LessonPage(List<LessonView> items, int page, int size, long total) {}
    private final StudyLessonRepository lessons;
    private final AdvancedStudyService service;
    public AdvancedLessonController(StudyLessonRepository lessons, AdvancedStudyService service) { this.lessons = lessons; this.service = service; }
    @GetMapping
    public LessonPage list(@RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "10") int size) {
        if (page < 0 || size < 1 || size > 50) throw new IllegalArgumentException("Invalid page");
        var result = lessons.findAll(PageRequest.of(page, size, Sort.by("id")));
        return new LessonPage(result.map(LessonView::from).getContent(), page, size, result.getTotalElements());
    }
    @GetMapping("/{id}") public LessonView get(@PathVariable("id") long id) { return service.get(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public LessonView create(@Valid @RequestBody CreateLesson request) { return service.create(request.title()); }
}
