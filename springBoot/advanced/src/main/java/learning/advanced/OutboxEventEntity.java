package learning.advanced;

import jakarta.persistence.*;
@Entity @Table(name = "advanced_outbox")
public class OutboxEventEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "lesson_id", nullable = false) private long lessonId;
    @Column(name = "event_type", nullable = false, length = 100) private String eventType;
    @Column(nullable = false) private boolean delivered;
    protected OutboxEventEntity() {}
    public OutboxEventEntity(long lessonId, String eventType) { this.lessonId = lessonId; this.eventType = eventType; }
    public Long getId() { return id; }
}
