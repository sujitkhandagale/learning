# Spring Boot — lesson 15: Flyway migrations and schema ownership

One tool should own production schema evolution. The companion uses Flyway migrations and Hibernate validation rather than automatic schema updates. Applied migration checksums detect unexpected edits; add a new migration for a change instead of rewriting history. The SQL below targets the embedded H2 lab, so adapt and test a separate migration for MySQL or another production dialect.

## Source files

- [src/main/resources/db/migration/V1__advanced_schema.sql](src/main/resources/db/migration/V1__advanced_schema.sql)

## Environment and run instructions

Run mvn test in springBoot/advanced. The configured migration location is the standard classpath:db/migration and the full pom includes the Boot Flyway starter.

## Expected result

Flyway applies the initial migration and Hibernate schema validation succeeds for the companion mappings.

## Exercise

Add V2__lesson_category.sql as an expand-only migration and test an upgrade from V1.

## Check your approach

Add a nullable field first, update compatible code, backfill, and verify before a later constraint-tightening migration.

## Watch for this

Do not use ddl-auto=update as a replacement for reviewable migrations. Test the real target database dialect before deployment.
