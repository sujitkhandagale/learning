# MySQL — lesson 24: Replication, lag, and production query monitoring

Replication copies changes but can lag and can propagate mistakes. A read replica may not yet reflect a just-committed write, so read routing is a consistency decision. Use read-only monitoring first: inspect replication state, recent errors, workload summaries, and slow queries. Topology changes, failover, and log purging belong in a separate tested operational plan.

## Source files

- [monitor.sql](monitor.sql)

## Environment and run instructions

Run with a read-only monitoring identity on an authorized practice server with the required Performance Schema visibility. No replication topology is configured by this script.

## Expected result

A standalone practice server may show no replication rows. Statement summaries depend on enabled instrumentation and observed workload.

## Exercise

Write a read-after-write policy for a user who just completed a lesson.

## Check your approach

Route that confirmation read to a source that can satisfy the required consistency, or use a verified synchronization mechanism; do not assume an arbitrary replica has caught up.

## Watch for this

A zero lag indicator alone is not a complete correctness or failover guarantee. Verify channel health, errors, recovery objectives, and application behavior.
