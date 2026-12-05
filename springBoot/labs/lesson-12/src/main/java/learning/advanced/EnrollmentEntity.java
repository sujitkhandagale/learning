package learning.advanced;

import jakarta.persistence.*;
@Entity @Table(name = "advanced_enrollments")
public class EnrollmentEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "course_id") private StudyCourseEntity course;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "lesson_id") private StudyLessonEntity lesson;
    protected EnrollmentEntity() {}
    public EnrollmentEntity(StudyCourseEntity course, StudyLessonEntity lesson) { this.course = course; this.lesson = lesson; }
    public StudyCourseEntity getCourse() { return course; }
    public StudyLessonEntity getLesson() { return lesson; }
}
