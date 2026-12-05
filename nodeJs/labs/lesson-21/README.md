# Node.js — lesson 21: Bounded concurrency and failure policy

Promise.all starts no work by itself, but mapping an async function over a large array can eagerly start too many operations. A bounded worker loop starts at most a chosen number. Decide separately whether a failure stops new work, collects per-item errors, or triggers cancellation. In-flight tasks may still finish after one task fails.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs

## Expected result

[ 2, 4, 6, 8 ]

## Exercise

Instrument active and peak counts around a delayed task and assert peak never exceeds two.

## Check your approach

Increment active before awaiting, update peak, decrement in finally, and check the observed peak after mapLimit finishes.

## Watch for this

This teaching helper rejects on a worker failure but does not cancel remaining workers. Add an explicit shared stop signal when stop-on-first-error is required.
