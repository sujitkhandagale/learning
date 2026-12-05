# JavaScript — lesson 13: The event loop, tasks, and microtasks

Synchronous JavaScript runs to completion on its current execution thread. Promise reactions and queueMicrotask callbacks run at microtask checkpoints, while timers schedule later tasks. Awaiting an already resolved promise yields within that scheduling model; it does not move CPU work to another thread. A long microtask chain can still delay user interaction.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

Run in a browser console or Node.js 22+ as node main.mjs.

## Expected result

A
E
B
C
D

## Exercise

Place another Promise.then inside the first promise callback and predict its position.

## Check your approach

The nested reaction is appended after the already queued C callback, so it runs before D and after C.

## Watch for this

Node also has runtime-specific queues such as process.nextTick. Do not assume every host has identical scheduling phases.
