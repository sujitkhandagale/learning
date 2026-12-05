# Spring Boot — lesson 13: Service transactions and an outbox write boundary

A service transaction should own the business unit of work. The companion creates a lesson and an outbox fact in the same transaction, then publishes an in-process event whose listener is defined later. This keeps the database fact atomic while making the external-delivery gap visible. Proxy-based transactions must be entered through the managed service boundary.

## Source files

- [src/main/java/learning/advanced/AdvancedStudyService.java](src/main/java/learning/advanced/AdvancedStudyService.java)

## Environment and run instructions

Run the complete companion tests. The outbox classes used here are supplied by lesson 21 in the same advanced project.

## Expected result

Creating a valid lesson inserts a lesson and an outbox event together. An exception before commit rolls back both.

## Exercise

Force the outbox insert to fail in an integration test and verify no lesson commits.

## Check your approach

Use a controlled failing repository or a real constraint violation in a disposable test transaction, then verify from a fresh transaction after rollback.

## Watch for this

Self-invocation bypasses normal proxy interception. Calling another @Transactional method on this inside the same object does not establish a new proxy boundary.
