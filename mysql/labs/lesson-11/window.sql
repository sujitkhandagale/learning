SELECT course_id, id, title, minutes,
  ROW_NUMBER() OVER (PARTITION BY course_id ORDER BY minutes DESC, id) AS duration_rank,
  SUM(minutes) OVER (
    PARTITION BY course_id ORDER BY id
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS running_minutes
FROM learning_tutorial_mysql.lessons
ORDER BY course_id, id;
