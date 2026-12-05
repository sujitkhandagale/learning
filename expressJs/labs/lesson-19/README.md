# Express — lesson 19: Server-sent events and connection cleanup

Server-sent events keep a response open and send UTF-8 event frames separated by blank lines. They are useful for one-way updates. A connection owner must clear timers and stop work when the client disconnects. Respect backpressure and avoid accumulating an unbounded per-client queue.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

Install express@5, run node server.mjs, then curl -N http://127.0.0.1:3000/events. Stop the client after several events.

## Expected result

An event frame arrives about once per second and the connection ends when the client disconnects.

## Exercise

Connect with EventSource from a same-origin page and render tick values as text.

## Check your approach

Create new EventSource("/events"), handle message events with JSON.parse, update textContent, and call source.close when disposing the view.

## Watch for this

This lab drops ticks while blocked and has no durable replay. A real event feed needs a retention and Last-Event-ID policy.
