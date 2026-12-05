# React — lesson 16: Memoization, identity, and profiling

memo can skip a child render when its props compare equal. useMemo retains a calculation result and useCallback retains a function identity between dependency changes. These are performance tools, not correctness guarantees. Measure with the Profiler and verify that the work being avoided is more expensive than the optimization overhead.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Replace src/App.jsx and inspect renders using React developer tools Profiler if available.

## Expected result

Filtering and selection work; selecting an item does not change the filtered data props.

## Exercise

Remove memoization and compare representative profiling results rather than render-count guesses.

## Check your approach

Use the same list size and interaction sequence for both versions, then compare commit duration and user-visible latency.

## Watch for this

React Compiler may perform memoization in configured projects. Do not assume a manual optimization is necessary or preserve it without evidence.
