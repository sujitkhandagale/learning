# Spring Boot — lesson 19: Async work, scheduling, and bounded executors

@Async dispatches managed calls through an executor; @Scheduled owns periodic execution independently of an HTTP request. Use bounded queues and define rejection, timeout, and shutdown behavior. Thread-bound transaction and security context do not automatically become a safe asynchronous workflow. A durable job belongs in persistent job infrastructure when it must survive process failure.

## Source files

- [src/main/java/learning/advanced/WorkConfig.java](src/main/java/learning/advanced/WorkConfig.java)
- [src/main/java/learning/advanced/BackgroundStudyReport.java](src/main/java/learning/advanced/BackgroundStudyReport.java)

## Environment and run instructions

Run the full companion and inspect its bounded executor configuration and periodic count log. Call countAsync through an injected BackgroundStudyReport bean in an integration test.

## Expected result

The async result completes with the current count and the scheduled job logs periodically.

## Exercise

Define what should happen when the task queue is full.

## Check your approach

Choose a tested rejection policy and surface a bounded retry or failure response. Avoid silently creating more threads to hide overload.

## Watch for this

An in-process scheduled task runs in every application instance unless coordinated. Do not assume a singleton schedule across a cluster.
