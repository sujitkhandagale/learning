package learning.advanced;

import java.util.List;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
public interface EnrollmentRepository extends JpaRepository<EnrollmentEntity, Long> {
    @EntityGraph(attributePaths = {"course", "lesson"})
    List<EnrollmentEntity> findByCourse_Id(Long courseId);
}
