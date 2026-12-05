# Express — lesson 24: Readiness, shutdown, and deployment verification

A web service lifecycle includes startup checks, readiness, accepted work, and shutdown. Keep liveness lightweight and make readiness reflect whether new requests can be served. Stop accepting connections before closing owned resources. A deployment should verify real routes after startup rather than assuming a listening port proves the application is ready.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

Run with express@5. Request /live, /ready, and /lessons, then stop the process with Ctrl+C.

## Expected result

All three routes return 200 before shutdown, and the terminal logs HTTP drained during cleanup.

## Exercise

Extend startup so ready stays false until the database pool has passed a bounded health check.

## Check your approach

Initialize dependencies first, record readiness only after success, and make failed startup exit rather than exposing a permanently broken service.

## Watch for this

Do not use an expensive database query as a liveness probe that can create a restart storm during a downstream outage.
