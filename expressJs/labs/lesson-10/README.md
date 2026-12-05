# Express — lesson 10: HTTP caching and conditional requests

An ETag identifies a representation so a client can ask whether it changed. A matching conditional GET can return 304 without a body. Cache-Control states who may cache a response and for how long. Private user data requires a different policy from public reference data; do not reuse a public cache policy on account-specific content.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

Install express@5 in a scratch project. Run node server.mjs. Request curl -i http://127.0.0.1:3000/catalog, then repeat with If-None-Match containing the returned ETag.

## Expected result

The first response is 200 with an ETag; a matching conditional request returns 304 with no representation body.

## Exercise

Change the catalog title and compare the new ETag.

## Check your approach

Restart after changing the data. The validator changes, so the old If-None-Match receives a fresh 200 response.

## Watch for this

A cache validator is not an authorization check or a general database version token.
