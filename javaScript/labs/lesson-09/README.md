# JavaScript — lesson 09: Prototypes, classes, and this

Objects inherit through a prototype chain. Class syntax organizes constructors and prototype methods without changing that underlying model. A normal method receives this from its call site; extracting the method removes that receiver. Arrow functions instead capture the surrounding this and are useful where that capture is intentional.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

Run node main.mjs with Node.js 22+, or paste the code into a browser console.

## Expected result

Course: JavaScript
true

## Exercise

Add a subclass with an overridden describe method that calls super.describe().

## Check your approach

Use class AdvancedCourse extends Course { describe() { return super.describe() + " / advanced"; } }.

## Watch for this

Do not use an arrow function as an object-literal method when you expect this to refer to that object.
