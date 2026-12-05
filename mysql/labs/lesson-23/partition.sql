USE learning_advanced_mysql;
CREATE TABLE adv_events (
  id BIGINT NOT NULL,
  logged_on DATE NOT NULL,
  message VARCHAR(100) NOT NULL,
  PRIMARY KEY (id, logged_on)
) ENGINE=InnoDB
PARTITION BY RANGE COLUMNS(logged_on) (
  PARTITION p_before_2027 VALUES LESS THAN ('2027-01-01'),
  PARTITION p_future VALUES LESS THAN (MAXVALUE)
);
INSERT INTO adv_events VALUES (1, '2026-06-01', 'Study event');
EXPLAIN SELECT id, message FROM adv_events WHERE logged_on >= '2026-01-01' AND logged_on < '2027-01-01';
