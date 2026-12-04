CREATE DATABASE IF NOT EXISTS learning_project_mysql CHARACTER SET utf8mb4;
USE learning_project_mysql;
CREATE TABLE IF NOT EXISTS study_courses (
  id INT PRIMARY KEY,
  title VARCHAR(100) NOT NULL
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS study_lessons (
  id INT PRIMARY KEY,
  course_id INT NOT NULL,
  title VARCHAR(100) NOT NULL,
  done BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT study_lesson_course FOREIGN KEY (course_id) REFERENCES study_courses(id),
  CONSTRAINT study_done_boolean CHECK (done IN (0, 1))
) ENGINE=InnoDB;
START TRANSACTION;
INSERT INTO study_courses (id, title)
  SELECT 1, 'JavaScript' WHERE NOT EXISTS (SELECT 1 FROM study_courses WHERE id = 1);
INSERT INTO study_courses (id, title)
  SELECT 2, 'Java' WHERE NOT EXISTS (SELECT 1 FROM study_courses WHERE id = 2);
INSERT INTO study_courses (id, title)
  SELECT 3, 'SCSS' WHERE NOT EXISTS (SELECT 1 FROM study_courses WHERE id = 3);
INSERT INTO study_lessons (id, course_id, title, done)
  SELECT 1, 1, 'Modules', TRUE WHERE NOT EXISTS (SELECT 1 FROM study_lessons WHERE id = 1);
INSERT INTO study_lessons (id, course_id, title, done)
  SELECT 2, 1, 'Promises', FALSE WHERE NOT EXISTS (SELECT 1 FROM study_lessons WHERE id = 2);
INSERT INTO study_lessons (id, course_id, title, done)
  SELECT 3, 2, 'Collections', TRUE WHERE NOT EXISTS (SELECT 1 FROM study_lessons WHERE id = 3);
COMMIT;
SELECT c.id, c.title,
       COUNT(l.id) AS total,
       COALESCE(SUM(l.done), 0) AS completed,
       COALESCE(ROUND(SUM(l.done) * 100.0 / NULLIF(COUNT(l.id), 0), 1), 0) AS percent_complete
FROM study_courses AS c
LEFT JOIN study_lessons AS l ON l.course_id = c.id
GROUP BY c.id, c.title
ORDER BY c.id;
