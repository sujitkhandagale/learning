# React — lesson 14: Component tests with accessible queries

Component tests render a small interface and interact through its public controls. Queries by role and accessible name encourage useful semantics. jsdom supplies a simulated DOM for these tests; it is not a layout engine and cannot prove visual correctness. Explicit cleanup keeps test DOM and subscriptions isolated.

## Source files

- [src/Counter.jsx](src/Counter.jsx)
- [src/Counter.test.jsx](src/Counter.test.jsx)

## Environment and run instructions

In the Vite scaffold run npm install -D vitest jsdom @testing-library/react @testing-library/dom. Save both files, then npx vitest run src/Counter.test.jsx.

## Expected result

One component test passes.

## Exercise

Test a disabled state after reaching a maximum count.

## Check your approach

Give the component a maximum, disable the button at that count, and assert the disabled property through the accessible button query.

## Watch for this

fireEvent is a low-level event helper. Use realistic user-event or browser tests when full keyboard and pointer sequences matter.
