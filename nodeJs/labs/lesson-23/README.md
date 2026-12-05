# Node.js — lesson 23: Graceful shutdown and readiness

A shutdown signal should move the process out of readiness, stop new requests, allow active work a deadline, then close owned resources. A forced deadline is a fallback rather than the primary cleanup path. Real services should also drain background work, finish telemetry, and close connection pools in the correct order.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

node server.mjs
# In another terminal: curl http://127.0.0.1:3000/
# Press Ctrl+C in the server terminal.

## Expected result

The health response reports ready: true. Shutdown logs Drained and the process exits.

## Exercise

Add an asynchronous resource close after the HTTP server drains.

## Check your approach

Move the close callback into an async cleanup path, await the pool or worker shutdown, then clear the shared deadline.

## Watch for this

The small server replies immediately. Long-lived streams and upgraded connections need explicit ownership and termination rules.
