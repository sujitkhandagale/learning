# JavaScript — lesson 20: Event delegation, custom events, and cleanup

Many DOM events bubble from the target through ancestor elements. A parent handler can inspect the closest matching control and act for dynamically added children. CustomEvent carries an application payload in detail. AbortSignal can remove a group of event listeners when a view is disposed.

## Source files

- [index.html](index.html)

## Environment and run instructions

Open the scratch page and activate the button with mouse or keyboard.

## Expected result

The status reads Completed 1.

## Exercise

Append another list item after initialization and confirm it works without another click listener.

## Check your approach

Create a second button with data-id="2" under the list. The existing parent handler finds it.

## Watch for this

Not every event bubbles. Use the appropriate bubbling event or capture option for the behavior you need.
