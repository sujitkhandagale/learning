# React — lesson 18: Transitions and deferred rendering

A transition marks a state update as nonurgent so React can keep urgent interactions responsive. useDeferredValue lets part of the interface lag behind an input value. Neither mechanism makes an expensive synchronous event-handler calculation asynchronous. Split expensive rendering into components and measure a realistic workload.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Replace src/App.jsx and type a numeric query. Profile with a representative slower result renderer if needed.

## Expected result

The input remains controlled and the result count eventually matches the latest query.

## Exercise

Implement the same split using useTransition and a separate result-query state.

## Check your approach

Keep setQuery urgent and call setResultQuery inside startTransition. Display isPending while the nonurgent result update is rendering.

## Watch for this

A transition is not a debounce and does not reduce the number of network requests by itself.
