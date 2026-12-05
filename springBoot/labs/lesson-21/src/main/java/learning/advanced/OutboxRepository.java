package learning.advanced;

import org.springframework.data.jpa.repository.JpaRepository;
public interface OutboxRepository extends JpaRepository<OutboxEventEntity, Long> {}
