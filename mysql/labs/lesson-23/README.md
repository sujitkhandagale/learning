# MySQL — lesson 23: Partitioning and pruning

Partitioning divides a table into physical partitions under one logical name. Pruning can skip partitions when a predicate matches the partition key. It does not replace indexes or automatically make every query faster. MySQL imposes restrictions on partitioned tables, including how partition columns relate to unique keys; check those before choosing the design.

## Source files

- [partition.sql](partition.sql)

## Environment and run instructions

Run once in the advanced practice database on MySQL 8.4+.

## Expected result

EXPLAIN identifies the relevant partition for the bounded 2026 query; the stored row belongs to p_before_2027.

## Exercise

Compare a query filtering only message and inspect its partition coverage.

## Check your approach

Without a usable logged_on condition, the optimizer generally cannot prune by the chosen partition key.

## Watch for this

Dropping a partition deletes its data. Retention operations require a tested backup and an explicit operational procedure.
