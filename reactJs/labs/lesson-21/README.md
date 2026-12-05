# React — lesson 21: External stores and consistent snapshots

useSyncExternalStore connects React rendering to an external source with a subscription and snapshot contract. A snapshot must retain its identity while the store has not changed. Return an unsubscribe function and keep subscription functions stable. For server rendering, supply a consistent initial server snapshot.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Replace src/App.jsx and click the counter.

## Expected result

The rendered count follows the external value.

## Exercise

Convert the snapshot to an object while preserving reference stability.

## Check your approach

Replace the stored value with an immutable object only on an update and return that object directly; do not create a fresh object inside every getSnapshot call.

## Watch for this

A mutable module-level store is shared across server requests if used on a server. Isolate per-user/request state rather than copying this browser-only store into SSR.
