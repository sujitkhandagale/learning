# Express — lesson 18: Transactions across a service boundary

A route should delegate a database workflow to a service rather than manage scattered independent writes. When multiple statements must succeed together, acquire one connection and keep the transaction on it. Parameterize values, rollback on failure, and release in finally. This reusable service requires the MySQL practice schema and mysql2.

## Source files

- [service.mjs](service.mjs)

## Environment and run instructions

Install mysql2 in a separate lab and use the configured pool from Node.js lesson 15. Call completePair(pool, 1, 2) against the seeded practice database. Do not mount this mutation before the earlier authentication/authorization boundary.

## Expected result

Both practice lessons become complete after commit. An absent target causes a rollback and failure.

## Exercise

Add a test that forces the second SQL operation to fail and verifies rollback.

## Check your approach

Use a real disposable test database, inject a failure after the locked read, then query both rows from a separate connection after the transaction settles.

## Watch for this

Do not run transaction statements through pool.execute individually: different calls may use different connections.
