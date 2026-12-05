# MySQL — lesson 16: Composite indexes, covering plans, and EXPLAIN ANALYZE

A composite index orders values by its column sequence. Equality filters, range filters, and sort requirements affect whether that order is useful. A covering plan can read selected values from the index without a separate row lookup. EXPLAIN estimates; EXPLAIN ANALYZE executes the query and reports observed work, so use it deliberately on a safe workload.

## Source files

- [plan.sql](plan.sql)

## Environment and run instructions

Run once against the practice table, then inspect chosen indexes, examined rows, and execution details. Repeating CREATE INDEX with the same name produces an error.

## Expected result

Both statements return plan information; the SELECT result would be Promises with the unchanged seed. Exact plan selection varies.

## Exercise

Compare a query filtering only done and explain why the leading-prefix choice changes.

## Check your approach

The index begins with course_id, so a done-only predicate does not select the same narrow leading range. Measure whether a separate index is justified.

## Watch for this

An added index also increases write and storage cost. Do not retain duplicate indexes without checking their complete query coverage.
