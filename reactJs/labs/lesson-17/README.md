# React — lesson 17: Code splitting with lazy and Suspense

lazy defers loading a component module until it is rendered. Suspense provides a fallback while that import is pending. The imported module must provide a default component export for this usage. Loading failures belong in an error boundary. Splitting every tiny component creates overhead, so choose meaningful feature boundaries.

## Source files

- [src/Report.jsx](src/Report.jsx)
- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Save both files in the Vite scaffold. Run npm run build and inspect the generated chunks, or use the development network panel while opening the report.

## Expected result

The report appears after loading. A production build creates a separate report chunk.

## Exercise

Wrap the Suspense region in the error boundary from lesson 19.

## Check your approach

Place the boundary outside Suspense so a rejected module import produces a useful error fallback rather than an uncaught application failure.

## Watch for this

A fast local import may finish before its loading fallback is visible. That does not mean splitting or Suspense is broken.
