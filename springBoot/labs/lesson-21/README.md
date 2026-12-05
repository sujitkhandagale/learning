# Spring Boot — lesson 21: Transactional events and the outbox delivery gap

A transactional listener can run after a successful commit, avoiding a notification for a rolled-back write. It still runs in the same process and can be lost if the process fails at the wrong time. An outbox row written with the business transaction provides a durable fact for a separate retryable publisher. The companion stores that fact but deliberately does not pretend its logging listener is a complete publisher.

## Source files

- [src/main/java/learning/advanced/OutboxEventEntity.java](src/main/java/learning/advanced/OutboxEventEntity.java)
- [src/main/java/learning/advanced/OutboxRepository.java](src/main/java/learning/advanced/OutboxRepository.java)
- [src/main/java/learning/advanced/LessonCreated.java](src/main/java/learning/advanced/LessonCreated.java)
- [src/main/java/learning/advanced/LessonCreatedListener.java](src/main/java/learning/advanced/LessonCreatedListener.java)

## Environment and run instructions

Run the full companion and its service integration test. Add a committed service invocation in a separate test to observe the after-commit listener.

## Expected result

Successful committed creation leaves both the lesson and outbox fact; a rolled-back test does not trigger the after-commit log.

## Exercise

Design a publisher that claims pending rows and makes duplicate delivery safe.

## Check your approach

Give every event an idempotency identity, use bounded batches, persist delivery state/retry evidence, and test crash points before and after external acknowledgement.

## Watch for this

After-commit listeners are not exactly-once delivery. Database persistence and an external message broker cannot be assumed to share one atomic commit.
