# React — lesson 22: Form Actions and useActionState

React 19 form Actions can receive FormData and return updated state through useActionState. The Hook supplies pending state and serializes the action’s state updates. Validate data before saving and return expected validation failures as state. This example simulates saving locally and does not create a trusted server boundary.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Use React 19 in the Vite scaffold. Replace src/App.jsx and submit a title.

## Expected result

The button shows Saving… briefly, then the status reads Saved followed by the title.

## Exercise

Simulate a recoverable save failure and retain a useful retry message.

## Check your approach

Catch an expected transport failure inside the action, return a structured error state, and let the user submit again.

## Watch for this

Client validation can be bypassed. A real server action or API must independently authenticate, authorize, and validate the request.
