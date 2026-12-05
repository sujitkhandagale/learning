CREATE DATABASE IF NOT EXISTS learning_advanced_mysql CHARACTER SET utf8mb4;
USE learning_advanced_mysql;
CREATE TABLE adv_topics (id INT PRIMARY KEY, title VARCHAR(100) NOT NULL UNIQUE) ENGINE=InnoDB;
CREATE TABLE adv_tags (id INT PRIMARY KEY, name VARCHAR(50) NOT NULL UNIQUE) ENGINE=InnoDB;
CREATE TABLE adv_topic_tags (
  topic_id INT NOT NULL, tag_id INT NOT NULL,
  PRIMARY KEY (topic_id, tag_id),
  FOREIGN KEY (topic_id) REFERENCES adv_topics(id),
  FOREIGN KEY (tag_id) REFERENCES adv_tags(id)
) ENGINE=InnoDB;
INSERT INTO adv_topics VALUES (1, 'SQL modeling');
INSERT INTO adv_tags VALUES (1, 'database'), (2, 'backend');
INSERT INTO adv_topic_tags VALUES (1, 1), (1, 2);
SELECT t.title, g.name FROM adv_topics t
JOIN adv_topic_tags x ON x.topic_id = t.id JOIN adv_tags g ON g.id = x.tag_id ORDER BY g.name;
