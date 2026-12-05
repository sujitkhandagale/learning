# React — lesson 11: Refs, imperative handles, and controlled boundaries

Refs are useful for DOM operations such as focusing an input. useImperativeHandle can expose selected operations rather than the entire implementation. In React 19 a function component can receive ref as a prop. Most data flow should still use values and callbacks; a ref change does not trigger a render.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Use React 19 in the Vite scaffold. Replace src/App.jsx and activate Focus note.

## Expected result

Keyboard focus moves to the child input.

## Exercise

Add a selectAll operation to the handle.

## Check your approach

Expose selectAll: () => input.current?.select() and invoke it from a second button.

## Watch for this

React 18 components generally use forwardRef for this pattern. Do not mix a version-specific ref API into an older project without checking its React version.
