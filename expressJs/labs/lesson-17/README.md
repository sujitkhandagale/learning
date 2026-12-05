# Express — lesson 17: Rate limits and shared deployment state

A rate limiter enforces a policy over a time window. An in-memory counter is useful for a local lab but resets on restart and is independent in each process. A multi-instance deployment needs a suitable shared store and a trustworthy client key. Expose useful headers so clients can back off rather than repeatedly failing.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

npm install express@5 express-rate-limit. Run node server.mjs and request /practice four times within one minute.

## Expected result

The first three requests return 200; the fourth returns 429.

## Exercise

Use a stricter limiter for login than for ordinary read-only catalog access.

## Check your approach

Create separate middleware instances with independent windows and stores/prefixes, then mount each before its relevant route.

## Watch for this

IP-only policies affect shared networks and must handle IPv6 correctly. Do not use a spoofable forwarding header as a custom key.
