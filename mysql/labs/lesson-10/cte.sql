WITH RECURSIVE lesson_numbers AS (
  SELECT 1 AS number
  UNION ALL
  SELECT number + 1 FROM lesson_numbers WHERE number < 6
)
SELECT number, CONCAT('Lesson ', number) AS title
FROM lesson_numbers ORDER BY number;

WITH totals AS (
  SELECT course_id, COUNT(*) AS lesson_count
  FROM learning_tutorial_mysql.lessons GROUP BY course_id
)
SELECT course_id, lesson_count FROM totals WHERE lesson_count >= 2;
