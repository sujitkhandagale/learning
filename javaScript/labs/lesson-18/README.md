# JavaScript — lesson 18: Typed arrays, ArrayBuffer, and binary data

ArrayBuffer stores raw bytes. Typed arrays provide numeric views and DataView supports explicit byte order for structured fields. Multiple views may share the same underlying buffer, so a write through one can affect another. These APIs are useful for files, network protocols, audio, and worker transfers.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs or a browser console.

## Expected result

1,2,7,0
513
1

## Exercise

Read the first field as big-endian and explain the changed value.

## Check your approach

getUint16(0, false) reads 0x0102, which is 258 instead of 513.

## Watch for this

A typed array’s length counts elements, while byteLength counts bytes. They differ for multi-byte element types.
