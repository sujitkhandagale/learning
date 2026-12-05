# React — lesson 12: Asynchronous Effects and race-free cleanup

An Effect that loads data must clean up obsolete work when its dependencies change or it unmounts. Abort fetch where possible and ignore results from work that can no longer be cancelled. Keep loading, success, and failure states explicit. This example simulates latency locally so it can be run without a remote API.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Replace src/App.jsx, run the Vite server, and quickly switch from topic 1 to topic 2.

## Expected result

Topic 2 remains displayed even if the slower topic 1 promise finishes afterward.

## Exercise

Replace the simulator with fetch and an AbortController plus an error state.

## Check your approach

Abort in cleanup, check response.ok, handle non-abort errors, and still prevent obsolete state updates after parsing.

## Watch for this

Client Effects are not a complete data cache. Framework loaders or a query library may better handle deduplication, retries, and server rendering.
