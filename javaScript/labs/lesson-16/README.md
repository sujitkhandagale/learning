# JavaScript — lesson 16: Testing modules and injecting dependencies

A pure function can be checked without a browser or server. Dependency injection means passing a collaborator such as a clock instead of reading a global directly. Tests can then supply deterministic inputs. Use the Node built-in runner for these module tests; browser rendering still requires browser-oriented tests.

## Source files

- [review.mjs](review.mjs)
- [review.test.mjs](review.test.mjs)

## Environment and run instructions

Node.js 22+: node --test review.test.mjs

## Expected result

Two tests pass.

## Exercise

Add cases for zero minutes and a nonfinite interval.

## Check your approach

Assert dueAt(0, () => 42) === 42 and that dueAt(Infinity) throws RangeError.

## Watch for this

Mocking every internal helper can make tests follow implementation details. Prefer inputs and observable results.
