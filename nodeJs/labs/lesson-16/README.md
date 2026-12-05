# Node.js — lesson 16: Integration tests and asynchronous teardown

A useful integration test crosses a boundary such as HTTP and checks the public response. Let the operating system choose a free port so tests avoid fixed-port collisions. Await startup before requesting and await shutdown afterward. Keep such tests separate from unit tests that require no sockets.

## Source files

- [http.test.mjs](http.test.mjs)

## Environment and run instructions

node --test http.test.mjs (requires permission to bind localhost).

## Expected result

One integration test passes and the process exits cleanly.

## Exercise

Add a 404 branch and a second assertion for an unknown path.

## Check your approach

Check req.url before replying; request /missing and assert status 404 plus the error body.

## Watch for this

An open server or timer can keep a test process running after assertions pass. Teardown is part of the test contract.
