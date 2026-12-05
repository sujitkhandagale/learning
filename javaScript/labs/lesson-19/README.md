# JavaScript — lesson 19: Web Workers and transferable ownership

A dedicated worker has a separate JavaScript execution context and communicates through messages. It does not have DOM access. Structured cloning copies many message values; transfer lists move ownership of supported buffers instead. Keep messages small, handle worker errors, and terminate a worker when its owner is finished.

## Source files

- [worker.js](worker.js)
- [app.js](app.js)
- [index.html](index.html)

## Environment and run instructions

Serve these files together over HTTP and open index.html.

## Expected result

The console first logs 0 for the detached byteLength, then 60 for the computed sum.

## Exercise

Send a job identifier along with the buffer and return it with the result.

## Check your approach

Send { id: 1, buffer: values.buffer } with the same transfer list. Read event.data.buffer and return { id, total }.

## Watch for this

After a buffer is transferred, the sender cannot keep using its old contents. Copy first if both contexts need independent data.
