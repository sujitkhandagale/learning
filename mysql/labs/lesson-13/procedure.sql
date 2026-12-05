USE learning_advanced_mysql;
DELIMITER $$
CREATE PROCEDURE adv_progress(IN p_done INT, IN p_total INT, OUT p_percent DECIMAL(6,2))
BEGIN
  IF p_total IS NULL OR p_done IS NULL OR p_total <= 0 OR p_done < 0 OR p_done > p_total THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Invalid counts';
  END IF;
  SET p_percent = ROUND(p_done * 100.0 / p_total, 2);
END$$
DELIMITER ;
CALL adv_progress(6, 24, @percent);
SELECT @percent;
