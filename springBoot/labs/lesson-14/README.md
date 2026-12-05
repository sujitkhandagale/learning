# Spring Boot — lesson 14: Pagination, sorting, and bounded API responses

A database page needs bounded size and a deterministic order. Restrict sort choices and use a stable ID tie-breaker. Return your own response DTO so framework serialization changes do not become API changes. A Page can require a count query; a Slice or cursor model may fit a large feed better.

## Source files

- [src/main/java/learning/advanced/AdvancedLessonController.java](src/main/java/learning/advanced/AdvancedLessonController.java)

## Environment and run instructions

Run the full companion with STUDY_PASSWORD configured. Request /advanced/lessons?page=0&size=5 with Basic credentials. Mutation requests in the default browser-compatible security profile require CSRF protection as described in lesson 17.

## Expected result

An authenticated GET returns items, page, size, and total. An oversized size is rejected with a validation problem response.

## Exercise

Add a done filter through the repository’s findByDone method.

## Check your approach

Validate the optional boolean, choose the appropriate query, retain the same page ordering, and test empty and final pages.

## Watch for this

Do not accept an arbitrary client field name as an unrestricted sort expression.
