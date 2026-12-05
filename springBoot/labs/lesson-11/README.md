# Spring Boot — lesson 11: JPA entities, repositories, and optimistic versions

An entity has persistence identity and lifecycle rules that differ from a DTO or immutable value record. JPA needs a usable no-argument constructor. A version column enables optimistic locking for concurrent updates. Spring Data generates repository behavior from its interfaces; that removes boilerplate, not the need to inspect queries and transaction boundaries.

## Source files

- [src/main/java/learning/advanced/StudyLessonEntity.java](src/main/java/learning/advanced/StudyLessonEntity.java)
- [src/main/java/learning/advanced/StudyLessonRepository.java](src/main/java/learning/advanced/StudyLessonRepository.java)

## Environment and run instructions

Use the complete companion and run mvn test. Schema creation is owned by the migration in lesson 15; Hibernate validates it rather than silently updating it.

## Expected result

Entities can be created, retrieved, and completed through the tested service with optimistic version metadata.

## Exercise

Write a test where two transactions update the same version.

## Check your approach

Load the same entity into two independent persistence contexts, commit one update, and assert the second receives an optimistic-lock failure that the application maps appropriately.

## Watch for this

Optimistic locking prevents a class of lost updates; it does not decide the user-facing conflict resolution policy.
