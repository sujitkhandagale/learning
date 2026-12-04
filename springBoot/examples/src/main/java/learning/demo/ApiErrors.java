package learning.demo;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
@RestControllerAdvice
public class ApiErrors {
    @ExceptionHandler(LessonNotFound.class)
    public ResponseEntity<Map<String, String>> missing(LessonNotFound error) {
        return ResponseEntity.status(404).body(Map.of("error", error.getMessage()));
    }
    @ExceptionHandler({MethodArgumentNotValidException.class, IllegalArgumentException.class})
    public ResponseEntity<Map<String, String>> invalid(Exception error) {
        return ResponseEntity.badRequest().body(Map.of("error", "Title must contain 1–100 characters"));
    }
}
