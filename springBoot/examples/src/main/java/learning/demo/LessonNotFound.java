package learning.demo;
public class LessonNotFound extends RuntimeException {
    public LessonNotFound(long id) { super("Lesson " + id + " not found"); }
}
