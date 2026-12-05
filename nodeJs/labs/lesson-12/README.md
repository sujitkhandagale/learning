# Node.js — lesson 12: EventEmitter contracts and listener lifetimes

EventEmitter dispatches listeners synchronously in registration order. once removes a listener after its first notification. An unhandled error event has special failure behavior, so an owner should define the error path. Events announce an occurrence; they are not a durable queue or an acknowledgement protocol.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs

## Expected result

Added Events
First addition
0

## Exercise

Return a dispose function from a subscribe helper.

## Check your approach

Have subscribe call emitter.on and return () => emitter.off(eventName, listener); keep the listener reference in the closure.

## Watch for this

An async event listener returns a promise that a normal emit call does not await. Handle rejected asynchronous work explicitly.
