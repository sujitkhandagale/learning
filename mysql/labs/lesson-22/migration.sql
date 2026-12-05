USE learning_tutorial_mysql;
ALTER TABLE lessons ADD COLUMN published_at DATETIME NULL;
UPDATE lessons SET published_at = '2026-01-01 00:00:00'
WHERE done = TRUE AND published_at IS NULL;
SELECT id, done, published_at FROM lessons ORDER BY id;
SELECT COUNT(*) AS unfinished_backfill FROM lessons WHERE done = TRUE AND published_at IS NULL;
