# Node.js — lesson 10: Streams, backpressure, and compression

Streams let producers and consumers exchange chunks. Backpressure slows the producer when the consumer cannot keep up. pipeline connects stages and forwards failures while handling cleanup. A high-water mark is a buffering threshold, not a global memory cap. Use a bounded transform rather than collecting every chunk into an array.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs

## Expected result

modules
streams

## Exercise

Replace the final sink with createWriteStream for a large-output experiment.

## Check your approach

Import createWriteStream from node:fs and pass it as the final stage. In that version, do not accumulate output in a string.

## Watch for this

This small lab collects only two strings for inspection. Accumulating unbounded output defeats the point of streaming.
