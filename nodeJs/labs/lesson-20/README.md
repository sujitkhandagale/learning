# Node.js — lesson 20: AsyncLocalStorage and request context

Passing a request ID explicitly is often simplest. AsyncLocalStorage is useful when cross-cutting logging needs context across many asynchronous layers. run creates an asynchronous context, and getStore reads the current value. Keep the stored object small and avoid placing large request bodies or secrets in it.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs

## Expected result

request-a, request-b
undefined

## Exercise

Add a logger function reading getStore and call it from a nested async helper.

## Check your approach

Read context.getStore()?.id ?? "background" in the logger. Each helper invoked within a job retains its owning ID.

## Watch for this

Context propagation is not authorization. Never accept a logging context as proof of an authenticated identity.
