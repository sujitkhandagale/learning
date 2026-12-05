# Spring Boot: Project: a layered study service

The final project includes a Maven build, thread-safe in-memory service, REST controller, error advice, and focused service tests. The service validates its own input as well as relying on HTTP validation. Data resets when the process restarts. Use the supplied project rather than merging the scratch controllers.

## Requirements

Use JDK 21+ and Maven 3.9+. The supplied project pins Spring Boot 4.0.3 and uses the webmvc and validation starters. For lessons 01–07 use a separate practice project, or inspect the corresponding final-project files. Java files belong under src/main/java/learning/demo/. Intermediate and advanced lessons may require additional dependencies, infrastructure, or configuration; each lab states its prerequisites.

## Run

Commands starting with `springBoot/examples` start at the repository root. If already in this directory, skip that `cd` line.

```text
cd springBoot/examples
mvn test
mvn spring-boot:run
# In another terminal:
curl -H "Content-Type: application/json" -d '{"title":"Modules"}' http://localhost:8080/lessons
curl -X PATCH http://localhost:8080/lessons/1/complete
curl http://localhost:8080/lessons
```

## Expected result

Tests pass when dependencies are installed. POST creates an unfinished lesson; PATCH marks it complete; GET returns the completed lesson. A blank title returns 400 and completing id 99 returns 404.

## Exercise

Add a service method and endpoint to return a single lesson, with tests for an unknown ID.

ConcurrentHashMap supports concurrent access but does not persist data. A real database requires a repository boundary and transaction decisions.
