# React — lesson 09: Custom Hooks and reusable stateful logic

A custom Hook composes React Hooks and follows the same top-level calling rules. Each component calling it gets its own state. Return a small interface based on what consumers need rather than exposing all internal details. This example packages a bounded counter; it does not create a global store.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Use the Vite React scaffold from lesson 01. Replace src/App.jsx and run npm run dev. Each later React lab is independent unless its instructions say otherwise.

## Expected result

The counters change independently and stop at three.

## Exercise

Reject an invalid initial value before using this Hook in an application.

## Check your approach

Define and validate a contract such as 0 <= initial <= maximum in the owner or initializer, and test the boundary cases.

## Watch for this

Calling a custom Hook conditionally is still calling Hooks conditionally. Extract a component if the behavior is conditional.
