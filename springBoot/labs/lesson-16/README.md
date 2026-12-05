# Spring Boot — lesson 16: Database integration tests and real HTTP authorization checks

The companion tests run a real application context, migration, and embedded practice database. A transaction-scoped persistence test rolls back its fixtures. A separate HTTP test checks unauthenticated and authenticated reads using an actual random-port server. H2 is useful for a fast lab but does not prove behavior specific to MySQL; production code should also run target-database tests.

## Source files

- [src/test/java/learning/advanced/AdvancedApplicationTest.java](src/test/java/learning/advanced/AdvancedApplicationTest.java)

## Environment and run instructions

JDK 21+ and Maven 3.9+: cd springBoot/advanced, then mvn test. The test supplies local test credentials; do not reuse them for a deployed account.

## Expected result

Two integration tests pass when the complete companion is configured correctly and localhost sockets are permitted.

## Exercise

Run equivalent tests with a disposable container of your actual production database.

## Check your approach

Use Testcontainers or an isolated CI database matching the target engine/version, apply the same migrations, and test locking, constraints, and query behavior.

## Watch for this

A passing in-memory test is not evidence of production SQL compatibility, transaction isolation, or container networking.
