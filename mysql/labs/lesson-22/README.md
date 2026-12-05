# MySQL — lesson 22: Schema migrations and compatibility windows

A compatibility-safe migration usually adds a nullable field first, deploys code that understands old and new rows, backfills in bounded batches, and tightens constraints only after verification. MySQL DDL can implicitly commit and may wait on metadata locks. Choose supported online-DDL options from the exact operation and server version rather than assuming every ALTER is nonblocking.

## Source files

- [migration.sql](migration.sql)

## Environment and run instructions

Run the ALTER once against a practice copy. Run the backfill and verification queries after checking the business rule for the teaching timestamp.

## Expected result

Completed practice lessons gain the chosen timestamp, and unfinished_backfill is zero.

## Exercise

Plan a rollback that allows old application code to keep running.

## Check your approach

Keep the added nullable column during an application rollback, stop new writes if needed, and remove it only in a separately planned cleanup migration.

## Watch for this

CREATE TABLE IF NOT EXISTS is not schema evolution. Use versioned migration files and do not rely on ROLLBACK to undo arbitrary DDL.
