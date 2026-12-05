# MySQL: Project: a course progress report

The final script uses its own practice database and prefixed tables. It creates missing tables and inserts known seed IDs, using a no-op update when an ID already exists. Rerunning preserves existing project progress. The final query reports all courses, including those with no lessons.

## Requirements

Use MySQL 8.4+ and the mysql command-line client or an IDE SQL console. Lessons 02–07 build on the learning_tutorial_mysql database. The independent final project uses learning_project_mysql. SQL statements run in a database client, not a JavaScript console. Intermediate and advanced lessons may require additional dependencies, infrastructure, or configuration; each lab states its prerequisites.

## Run

Commands starting with `mysql/examples` start at the repository root. If already in this directory, skip that `cd` line.

```text
From the repository root, substituting your account name:
mysql -u YOUR_USER -p < mysql/examples/study.sql
```

## Expected result

On a fresh practice database: JavaScript total 2 / completed 1 / 50.0%; Java 1 / 1 / 100.0%; SCSS 0 / 0 / 0.0%.

## Exercise

Mark lesson id 2 complete in learning_project_mysql, then rerun the report.

CREATE TABLE IF NOT EXISTS does not update an existing table definition. Schema changes require a separate migration.
