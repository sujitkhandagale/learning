# React — lesson 20: Portals, dialogs, and focus restoration

A portal changes where elements are inserted into the DOM without changing their React ownership. A native dialog provides modal semantics and focus behavior. Opening and closing it are imperative DOM operations, so synchronize them in an Effect. Restore focus to the invoking control when the modal is disposed.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Replace src/App.jsx in a modern browser. Open the dialog and close it with its button or Escape.

## Expected result

The dialog is modal and focus returns to the invoking button after it closes.

## Exercise

Add a labeled input and confirm keyboard focus remains inside the open modal.

## Check your approach

Place a native labeled input inside the dialog and test Tab, Shift+Tab, Escape, and reopening with a keyboard.

## Watch for this

A portal alone does not create an accessible modal. Focus containment, accessible naming, dismissal, and scroll behavior still need deliberate handling.
