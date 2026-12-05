# Spring Boot advanced companion

This local learning project assembles the code from lessons 09–24. Read those lessons for the responsibilities, assumptions, and limits of each module.

## Requirements

JDK 21+, Maven 3.9+, and network access for the initial dependency download. The default profile uses a disposable in-memory H2 database, Flyway schema migrations, and Basic authentication on loopback port 8081. Data resets when the JVM ends.

## Verify and run

From the repository root:

```sh
cd springBoot/advanced
mvn verify
```

The tests supply isolated test credentials. To start the local app, set `STUDY_PASSWORD` to your own practice password through the environment, then run `mvn spring-boot:run`. Use the configured `learner` user for authenticated reads. The default profile retains CSRF protection for unsafe browser-authenticated requests.

The `jwt` profile additionally requires an actual test authorization server through `STUDY_ISSUER`; it is not needed by the default tests. The `observe` and `production` profiles demonstrate operations and packaging settings. They do not provision production infrastructure or replace a deployment review.

The project persists an outbox fact with lesson creation but does not implement a durable external-message publisher. Its cache, scheduled jobs, and H2 storage are local learning examples.
