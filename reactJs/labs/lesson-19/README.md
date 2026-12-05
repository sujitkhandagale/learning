# React — lesson 19: Error boundaries and recovery scope

An error boundary catches rendering failures in its descendant tree and supplies a fallback. It does not catch arbitrary event-handler failures or rejected promises outside rendering. Place boundaries at recoverable feature boundaries, log useful diagnostics through the reporting system, and make retry behavior reset the right state.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Replace src/App.jsx, trigger the practice failure, and activate Retry report. Development tooling may also show an error overlay.

## Expected result

A feature fallback appears while the Study library heading remains visible; retry restores the feature.

## Exercise

Catch a failed event-triggered save explicitly and show it as state instead of throwing it outside rendering.

## Check your approach

Use try/catch in the async event handler, set an error message state, and render a local status next to the form.

## Watch for this

Do not expose raw server errors or user data through a public fallback or client logs in production.
