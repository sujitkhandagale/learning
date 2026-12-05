USE learning_tutorial_mysql;
START TRANSACTION;
UPDATE lessons SET minutes = minutes + 1 WHERE id = 3;
-- Run this after session A is waiting for id 3.
UPDATE lessons SET minutes = minutes + 1 WHERE id = 1;
ROLLBACK;
