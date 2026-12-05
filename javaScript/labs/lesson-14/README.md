# JavaScript — lesson 14: Fetch, HTTP errors, and cancellation

fetch rejects for network or abort failures, but an HTTP 404 is still a response and needs an explicit status check. AbortController lets an owner cancel work it no longer needs. Always clean up timeout handles. This example reads the local Node project API, so the browser must be on the same origin or the server must explicitly allow its origin.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

Start nodeJs/examples with npm start. Run node main.mjs with Node.js 22+ to avoid cross-origin browser setup for this lab.

## Expected result

2 with the unchanged Node project data; otherwise a clear HTTP, network, or cancellation message.

## Exercise

Cancel immediately after starting the request and observe the error name.

## Check your approach

Call controller.abort() before fetch to cause rejection with an AbortError.

## Watch for this

Cancellation is not a transaction rollback. A server may already have processed a mutation when the client aborts.
