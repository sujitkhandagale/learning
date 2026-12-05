package learning.advanced;

import jakarta.persistence.*;
@Entity
@Table(name = "advanced_lessons")
public class StudyLessonEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 100) private String title;
    @Column(nullable = false) private boolean done;
    @Version private long version;
    protected StudyLessonEntity() {}
    public StudyLessonEntity(String title) { this.title = title; }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public boolean isDone() { return done; }
    public long getVersion() { return version; }
    public void complete() { done = true; }
}
