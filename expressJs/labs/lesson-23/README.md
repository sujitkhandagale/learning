# Express — lesson 23: Request IDs, structured logs, and redaction

Request logging should connect a response to server-side work using a stable request identifier. Generate or validate that identifier at the trust boundary. Record status and duration after the response finishes. Avoid logging bodies, cookies, authorization headers, and raw URLs that may contain sensitive query values.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

Run with express@5 and request /health. Inspect the response and the terminal JSON event.

## Expected result

The response header, response body, and log share the same request ID. The log includes status 200 and a variable duration.

## Exercise

Add a separate close listener to distinguish aborted responses from completed ones.

## Check your approach

On close, check whether res.writableFinished is false before logging an aborted outcome so normal completed responses are not counted twice.

## Watch for this

High-cardinality labels such as request IDs belong in logs or traces, not in an unbounded metrics label set.
