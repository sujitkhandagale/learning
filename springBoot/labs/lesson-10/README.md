# Spring Boot — lesson 10: DTOs, ProblemDetail, and validation errors

Request and response DTOs define the web contract separately from entities. ProblemDetail provides a structured error representation. Handle expected validation and missing-resource failures deliberately, and avoid returning raw exception internals. This advice belongs to the companion package and is shared by its controllers.

## Source files

- [src/main/java/learning/advanced/LessonView.java](src/main/java/learning/advanced/LessonView.java)
- [src/main/java/learning/advanced/LessonMissing.java](src/main/java/learning/advanced/LessonMissing.java)
- [src/main/java/learning/advanced/AdvancedErrors.java](src/main/java/learning/advanced/AdvancedErrors.java)

## Environment and run instructions

Run the complete companion project and its tests. Request a nonexistent lesson with valid authentication: GET /advanced/lessons/999.

## Expected result

The missing lesson response is HTTP 404 with a structured problem detail after authentication succeeds.

## Exercise

Add field-level validation errors without echoing sensitive rejected values.

## Check your approach

Extract safe field names and user-facing constraint messages from validation results and attach them as a bounded ProblemDetail property.

## Watch for this

Do not return JPA entities directly to avoid writing DTOs. Lazy relationships, cycles, and internal fields then become accidental web contracts.
