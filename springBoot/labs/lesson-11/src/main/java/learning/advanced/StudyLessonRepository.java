package learning.advanced;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
public interface StudyLessonRepository extends JpaRepository<StudyLessonEntity, Long> {
    Page<StudyLessonEntity> findByDone(boolean done, Pageable pageable);
}
