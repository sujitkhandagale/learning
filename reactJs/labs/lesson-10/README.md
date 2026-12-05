# React — lesson 10: Context, reducers, and state ownership

A reducer computes next state from current state and an action. Context delivers that state or a dispatch function to descendants without threading props through every intermediate component. Keep transitions pure and place providers near the consumers that need them. Context is a distribution mechanism, not automatic performance isolation.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Replace src/App.jsx in the Vite scaffold and run npm run dev.

## Expected result

Clicking the summary increases the shared completed count.

## Exercise

Split state and dispatch into two contexts for consumers that only dispatch.

## Check your approach

Create StateContext and DispatchContext, provide them separately, and make consumer Hooks enforce each provider requirement.

## Watch for this

Do not put every fast-changing field into one application-wide context. Measure updates and keep ownership local when possible.
