package learning.demo;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class LessonServiceTest {
    @Test
    void createsAndCompletesALesson() {
        LessonService service = new LessonService();
        Lesson created = service.create(" Modules ");
        assertEquals("Modules", created.title());
        assertFalse(created.done());
        assertTrue(service.complete(created.id()).done());
        assertEquals(1, service.list().size());
    }
    @Test
    void rejectsBlankTitlesWithoutAddingData() {
        LessonService service = new LessonService();
        assertThrows(IllegalArgumentException.class, () -> service.create("  "));
        assertTrue(service.list().isEmpty());
    }
    @Test
    void completingAMissingLessonFails() {
        assertThrows(LessonNotFound.class, () -> new LessonService().complete(99));
    }
}
