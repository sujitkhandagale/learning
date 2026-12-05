# Spring Boot — lesson 24: Production packaging and upgrade verification

An executable Boot JAR packages the application and its runtime dependencies. Test the artifact with the intended runtime settings, database engine, migration history, security mode, health endpoints, and shutdown process. The companion’s embedded database is intentionally disposable; a production profile must provide a supported durable datasource and compatible migrations.

## Source files

- [src/main/resources/application-production.properties](src/main/resources/application-production.properties)

## Environment and run instructions

From springBoot/advanced run mvn verify. Set STUDY_PASSWORD through the environment, then run java -jar target/study-advanced-1.0.0.jar --spring.profiles.active=production. Inspect health and authenticated GET /advanced/lessons, then stop gracefully.

## Expected result

The verified local artifact starts with the selected profile, serves its protected read API, and shuts down through the configured lifecycle.

## Exercise

Create an upgrade test from the previous schema migration on the real target database.

## Check your approach

Start from a known old schema snapshot, apply only forward migrations, start the new artifact, and verify both old-compatible reads and new behavior before a rollout.

## Watch for this

This production-named profile is a local packaging exercise, not a complete deployment configuration. It does not automatically provision TLS, durable storage, issuer policy, secret rotation, backups, or infrastructure.
