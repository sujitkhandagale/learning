package learning.advanced;

public class LessonMissing extends RuntimeException {
    public LessonMissing(long id) { super("Lesson " + id + " not found"); }
}
