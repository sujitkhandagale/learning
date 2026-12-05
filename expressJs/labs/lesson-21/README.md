# Express — lesson 21: Request-level testing with Supertest

Supertest can exercise an Express application without a separately managed fixed-port listener. Tests should verify status, response shape, and absence of side effects on invalid input. Export an app factory when tests need independent state. Keep setup and cleanup within each test so order does not hide dependencies.

## Source files

- [api.test.mjs](api.test.mjs)

## Environment and run instructions

npm install express@5 supertest
node --test api.test.mjs

## Expected result

Two request-level tests pass; localhost socket permission may be required by the environment.

## Exercise

Add a persistent in-memory list inside the factory and assert invalid POSTs do not add items.

## Check your approach

Define GET /lessons in the factory, make an invalid POST, then assert the GET body is an empty array in the same test.

## Watch for this

A test of a simplified fixture does not prove the real project’s route wiring. Apply the same assertions to its exported app as the next step.
