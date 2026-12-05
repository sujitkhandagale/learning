# MySQL — lesson 18: Deadlocks, lock order, and transaction retries

A deadlock occurs when transactions wait cyclically on resources held by each other. InnoDB can choose a victim and roll it back. The application must retry the complete transaction from a fresh boundary when its policy permits, with a bounded retry count and backoff. Consistent lock ordering reduces, but does not eliminate, deadlocks.

## Source files

- [session-a.sql](session-a.sql)
- [session-b.sql](session-b.sql)

## Environment and run instructions

Use two dedicated practice connections. Interleave the marked steps as described, then ROLLBACK in both connections even after an error. Do not run the two scripts sequentially expecting a deadlock.

## Expected result

With deadlock detection enabled and the intended interleaving, one transaction receives a deadlock error and the other can continue before rollback.

## Exercise

Change both sessions to lock IDs in ascending order.

## Check your approach

Have both operations acquire id 1 before id 3. One waits at the first lock rather than forming the demonstrated cycle.

## Watch for this

A lock timeout and a deadlock are distinct errors and may have different rollback scope. Handle the driver/server contract explicitly.
