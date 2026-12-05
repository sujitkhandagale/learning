USE learning_tutorial_mysql;
START TRANSACTION;
UPDATE lessons SET minutes = minutes + 1 WHERE id = 1;
-- Pause until session B has updated id 3.
UPDATE lessons SET minutes = minutes + 1 WHERE id = 3;
ROLLBACK;
