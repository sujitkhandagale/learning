package learning.advanced;

public record LessonView(long id, String title, boolean done, long version) {
    public static LessonView from(StudyLessonEntity entity) {
        return new LessonView(entity.getId(), entity.getTitle(), entity.isDone(), entity.getVersion());
    }
}
