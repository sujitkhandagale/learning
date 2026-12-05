# JavaScript — lesson 21: Memory ownership, weak references, and leak diagnosis

Garbage collection frees objects that are no longer reachable; it cannot infer that an object retained by a live event listener is no longer useful. Explicit cleanup is more reliable than waiting for finalization. Weak references can support specialized caches but must not control correctness or resource release.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

Node.js 22+: node main.mjs, or paste into a browser console.

## Expected result

1

## Exercise

Use browser heap snapshots to compare repeatedly mounted views with and without disposal.

## Check your approach

Create and dispose a view repeatedly, force collection through developer tools if available, and inspect retained listener paths rather than relying only on total heap size.

## Watch for this

FinalizationRegistry callbacks are not guaranteed to run promptly or before shutdown. Never depend on them to commit data or close critical resources.
