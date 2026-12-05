USE learning_tutorial_mysql;
CREATE INDEX adv_course_done_title ON lessons(course_id, done, title);
EXPLAIN SELECT title FROM lessons WHERE course_id = 1 AND done = FALSE ORDER BY title;
EXPLAIN ANALYZE SELECT title FROM lessons WHERE course_id = 1 AND done = FALSE ORDER BY title;
