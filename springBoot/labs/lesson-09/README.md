# Spring Boot — lesson 09: Typed configuration, profiles, and validation

ConfigurationProperties groups related settings into a typed object. Validate required values at startup rather than finding a missing setting deep inside a request. Profiles select deliberate configuration variants, not a substitute for secret management. The Spring advanced lessons share a complete companion project in springBoot/advanced; their source files are assembled there so cross-module dependencies are available.

## Source files

- [pom.xml](pom.xml)
- [src/main/java/learning/advanced/AdvancedApplication.java](src/main/java/learning/advanced/AdvancedApplication.java)
- [src/main/java/learning/advanced/StudyProperties.java](src/main/java/learning/advanced/StudyProperties.java)
- [src/main/resources/application.properties](src/main/resources/application.properties)

## Environment and run instructions

Use the complete springBoot/advanced companion, not only these files: cd springBoot/advanced; mvn test. To run it, supply STUDY_PASSWORD through the environment and use mvn spring-boot:run.

## Expected result

The full companion starts on loopback port 8081 with validated properties; its tests provide separate test credentials.

## Exercise

Set study.page-size to zero and inspect startup validation.

## Check your approach

Supply STUDY_PAGE_SIZE=0 and confirm startup fails before accepting requests. Restore a valid value afterward.

## Watch for this

The H2 database is a lab convenience and resets with its JVM. A production database, migration plan, and credential provider must be configured separately.
