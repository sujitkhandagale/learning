USE learning_tutorial_mysql;
PREPARE adv_lessons FROM 'SELECT id, title FROM lessons WHERE course_id = ? ORDER BY id';
SET @course_id = 1;
EXECUTE adv_lessons USING @course_id;
SET @course_id = 2;
EXECUTE adv_lessons USING @course_id;
DEALLOCATE PREPARE adv_lessons;
