# Java — lesson 16: Unit tests, contracts, and boundary cases

A useful unit test establishes a contract for a small unit. Assert valid results, invalid inputs, and empty or boundary cases. JUnit Jupiter supports named tests and exception assertions. These tests run in a Maven project with the test dependency shown; they are not compiled with the plain javac command from earlier lessons.

## Source files

- [pom.xml](pom.xml)
- [src/test/java/ProgressTest.java](src/test/java/ProgressTest.java)

## Environment and run instructions

Save the files in a fresh Maven project with JDK 21+. Run mvn test.

## Expected result

Two tests pass.

## Exercise

Add tests for zero completed lessons and a fully completed course.

## Check your approach

Assert percent(0, 8) == 0 and percent(8, 8) == 100. Extract percent into a production class when it is used by an application.

## Watch for this

Avoid tests that duplicate the calculation in the expected expression; choose independently known answers.
