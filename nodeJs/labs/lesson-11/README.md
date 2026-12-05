# Node.js — lesson 11: Async iterators and line-oriented processing

for await...of consumes an asynchronous iterable. readline can turn a readable stream into a sequence of lines, keeping parsing separate from transport. Define what counts as an empty record and ensure the owner closes resources when exiting early. An iterator loop can await work per line to preserve ordering.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs

## Expected result

1: Modules
2: Streams

## Exercise

Stop after the first nonblank line and confirm cleanup still occurs.

## Check your approach

Break from the loop after logging the first record. The finally block still closes the interface and destroys the source.

## Watch for this

A line can itself be enormous. Streaming by line does not automatically enforce a maximum record size.
