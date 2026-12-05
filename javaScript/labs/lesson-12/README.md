# JavaScript — lesson 12: Iterators, generators, and lazy sequences

An iterable supplies an iterator through Symbol.iterator. A generator function implements that protocol and pauses at each yield. Consumers such as for...of ask for the next value as needed. Laziness reduces unnecessary allocation when a consumer needs only part of a large sequence.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs or a browser console.

## Expected result

9
10,11,12
1
2

## Exercise

Create a generator that yields only even lesson numbers.

## Check your approach

Use a normal range loop and yield number only when number % 2 === 0.

## Watch for this

Iterators are usually stateful and single-use. Create a fresh iterator when repeating a traversal.
