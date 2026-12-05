# MySQL — lesson 17: Isolation levels and locking reads

A normal consistent read and SELECT ... FOR UPDATE serve different purposes. A locking read can protect a read-then-write workflow within an explicit transaction. Isolation level changes what concurrent work can observe, but long transactions retain resources and can block unrelated operations. Keep the critical section small and lock rows in a predictable order.

## Source files

- [locking.sql](locking.sql)

## Environment and run instructions

Run all statements in one practice connection. To observe blocking, hold the transaction before rollback and attempt a conflicting update in a second connection.

## Expected result

The current connection sees its update; a conflicting second writer waits until the transaction ends.

## Exercise

Compare a normal SELECT in the second connection with a conflicting UPDATE.

## Check your approach

Under an appropriate MVCC isolation level, the normal read can see a committed version while the writer waits for the row lock.

## Watch for this

Locking more rows than intended can create a broad bottleneck. Verify predicates and supporting indexes.
