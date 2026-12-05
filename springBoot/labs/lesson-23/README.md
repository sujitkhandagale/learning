# Spring Boot — lesson 23: Actuator, metrics, and health exposure

Actuator can report health and metrics, while a registry exports metrics in a monitoring backend format. The companion exposes selected endpoints but makes only health paths public in its custom security chain. Liveness and readiness have different meanings: a downstream database outage should not automatically become a restart instruction for every application instance.

## Source files

- [src/main/resources/application-observe.properties](src/main/resources/application-observe.properties)

## Environment and run instructions

Run the full companion with the observe profile and configured STUDY_PASSWORD. Request /actuator/health publicly, then /actuator/prometheus with and without valid authentication.

## Expected result

Health is available without details. The metrics export requires authentication under the companion policy.

## Exercise

Add a custom domain metric without using user ID or lesson title as a metric label.

## Check your approach

Record a bounded operation/result label set, and keep high-cardinality request identifiers in logs or traces.

## Watch for this

Exposing every Actuator endpoint is not a safe default. Some endpoints reveal sensitive data or allow operational changes.
