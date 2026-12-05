USE learning_tutorial_mysql;
CREATE OR REPLACE SQL SECURITY INVOKER VIEW adv_course_progress AS
SELECT c.id, c.title, COUNT(l.id) AS total,
       COALESCE(SUM(l.done), 0) AS completed
FROM courses c LEFT JOIN lessons l ON l.course_id = c.id
GROUP BY c.id, c.title;
SELECT id, title, total, completed FROM adv_course_progress ORDER BY id;
