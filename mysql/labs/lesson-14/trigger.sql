USE learning_tutorial_mysql;
CREATE TABLE adv_lesson_audit (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  lesson_id INT NOT NULL, old_done BOOLEAN NOT NULL, new_done BOOLEAN NOT NULL,
  changed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
DELIMITER $$
CREATE TRIGGER adv_lesson_changed AFTER UPDATE ON lessons FOR EACH ROW
BEGIN
  IF NOT (OLD.done <=> NEW.done) THEN
    INSERT INTO adv_lesson_audit (lesson_id, old_done, new_done) VALUES (NEW.id, OLD.done, NEW.done);
  END IF;
END$$
DELIMITER ;
START TRANSACTION;
UPDATE lessons SET done = NOT done WHERE id = 1;
SELECT lesson_id, old_done, new_done FROM adv_lesson_audit ORDER BY id;
ROLLBACK;
