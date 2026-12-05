package learning.advanced;

import jakarta.persistence.*;
@Entity @Table(name = "advanced_courses")
public class StudyCourseEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 100) private String title;
    protected StudyCourseEntity() {}
    public StudyCourseEntity(String title) { this.title = title; }
    public Long getId() { return id; }
    public String getTitle() { return title; }
}
