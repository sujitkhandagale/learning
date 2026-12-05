# JavaScript — lesson 10: Coercion, destructuring, and immutable boundaries

JavaScript can convert values implicitly, which is convenient in some expressions and surprising in others. Convert and validate input at the boundary, then use a consistent internal type. Destructuring defaults apply to undefined rather than null. Object spread copies enumerable own properties one level deep, so nested state needs a deliberate copy.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs or a browser console.

## Expected result

7
light
true false

## Exercise

Reject an empty input before converting it to a number.

## Check your approach

Check typeof raw.done === "string" && raw.done.trim() !== "" before Number; Number("") otherwise becomes zero.

## Watch for this

structuredClone supports many data values but cannot clone functions. It is not a universal replacement for a defined application data model.
