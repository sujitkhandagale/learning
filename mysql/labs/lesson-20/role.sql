CREATE ROLE IF NOT EXISTS 'study_reader';
GRANT SELECT ON learning_tutorial_mysql.* TO 'study_reader';
SHOW GRANTS FOR 'study_reader';
