# Spring Boot — lesson 12: Relationships, lazy loading, and N+1 queries

A lazy relationship defers loading, but repeated traversal can create one query per row. Entity graphs can request a needed relationship set for a particular repository method. Keep open-in-view disabled in the companion so accidental database work does not leak into web serialization. Map to DTOs within a deliberate data-access boundary.

## Source files

- [src/main/java/learning/advanced/StudyCourseEntity.java](src/main/java/learning/advanced/StudyCourseEntity.java)
- [src/main/java/learning/advanced/EnrollmentEntity.java](src/main/java/learning/advanced/EnrollmentEntity.java)
- [src/main/java/learning/advanced/EnrollmentRepository.java](src/main/java/learning/advanced/EnrollmentRepository.java)

## Environment and run instructions

Compile and run the complete companion. Add integration fixtures for a course, two lessons, and enrollments, then inspect SQL for findByCourse_Id within a transaction.

## Expected result

The schema and repository compile; the graph can load the requested relationships without a per-row lazy query pattern for that method.

## Exercise

Create a DTO projection for the enrollment report and measure its SQL.

## Check your approach

Return exactly course title and lesson title through a tested query/projection, and compare rows, joins, and statement count with the entity-graph approach.

## Watch for this

Collection fetch joins combined with pagination need special care. Do not assume one graph annotation makes every paging query efficient.
