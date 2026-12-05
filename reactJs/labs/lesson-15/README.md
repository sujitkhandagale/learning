# React — lesson 15: Accessible reusable controls

A reusable form control must expose its accessible name and any error message. useId generates an identifier appropriate for component instances and server/client consistency. It is intended for accessibility relationships rather than list keys. Prefer native controls so keyboard and browser behavior are preserved.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Replace src/App.jsx. Focus the input and inspect its accessibility properties.

## Expected result

The input is named Lesson title and its empty-state error is associated with it.

## Exercise

Render two TitleField instances and verify their IDs do not collide.

## Check your approach

Give each field its own parent state; useId produces independent relationships for each rendered instance.

## Watch for this

Error announcements and timing require care. Avoid repeatedly announcing validation before a user has had a chance to enter a value.
