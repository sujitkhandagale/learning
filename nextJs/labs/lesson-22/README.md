# Next.js — lesson 22: Unit and request tests for App Router code

Route handlers use web Request and Response objects, which makes pure request validation easy to test when the handler does not depend on request-scoped framework APIs. Separate data policies from rendering, then add real server checks for routing and serialization. Component tests alone cannot prove Server Action authorization or deployment behavior.

## Source files

- [app/api/limit/route.js](app/api/limit/route.js)
- [tests/limit.test.js](tests/limit.test.js)

## Environment and run instructions

In a separate Next.js 16 scaffold run npm install -D vitest, save both files, and run npx vitest run tests/limit.test.js.

## Expected result

Two tests pass.

## Exercise

Add real HTTP checks against a production build for this route and a missing page.

## Check your approach

Build and start the scaffold, request /api/limit?size=1000 and /missing, and assert 400 and 404 respectively.

## Watch for this

cookies, headers, and many framework hooks require a real request context. Do not fake that context accidentally by testing only a helper.
