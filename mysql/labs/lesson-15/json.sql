USE learning_advanced_mysql;
CREATE TABLE adv_resources (
  id INT PRIMARY KEY,
  details JSON NOT NULL,
  level VARCHAR(20) GENERATED ALWAYS AS (JSON_UNQUOTE(JSON_EXTRACT(details, '$.level'))) STORED,
  INDEX idx_adv_level (level)
) ENGINE=InnoDB;
INSERT INTO adv_resources (id, details) VALUES
  (1, JSON_OBJECT('title', 'JSON queries', 'level', 'advanced'));
SELECT id, level, JSON_UNQUOTE(JSON_EXTRACT(details, '$.title')) AS title
FROM adv_resources WHERE level = 'advanced';
