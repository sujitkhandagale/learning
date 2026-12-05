# Node.js — lesson 09: Buffers, encodings, and binary boundaries

Buffer represents bytes in Node.js. An encoding defines how those bytes map to text. UTF-8 characters can use multiple bytes, so string length and byte length are different measures. Allocate initialized storage when handling untrusted or sensitive data, and validate binary lengths before interpreting fields.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

Node.js 22+: node main.mjs

## Expected result

4 5
636166c3a9
24
true

## Exercise

Try an emoji and compare JavaScript string length with Buffer.byteLength.

## Check your approach

Buffer.byteLength("😀", "utf8") is 4, while "😀".length is 2 UTF-16 code units.

## Watch for this

Buffer.allocUnsafe can expose previously used memory until every byte is overwritten. Prefer Buffer.alloc unless the performance need is established.
