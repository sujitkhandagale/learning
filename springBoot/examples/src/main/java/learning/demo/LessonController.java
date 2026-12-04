package learning.demo;
import java.util.List;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/lessons")
public class LessonController {
    public record CreateLesson(@NotBlank @Size(max = 100) String title) {}
    private final LessonService service;
    public LessonController(LessonService service) { this.service = service; }
    @GetMapping
    public List<Lesson> list() { return service.list(); }
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Lesson create(@Valid @RequestBody CreateLesson request) {
        return service.create(request.title());
    }
    @PatchMapping("/{id}/complete")
    public Lesson complete(@PathVariable("id") long id) { return service.complete(id); }
}
