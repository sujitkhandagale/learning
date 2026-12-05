# JavaScript — lesson 23: Rendering performance and observers

requestAnimationFrame schedules a visual update before a rendering opportunity. IntersectionObserver reports visibility changes asynchronously without manually polling every scroll event. Debounce repeated input when only the final value matters; throttle when bounded continuous updates matter. Measure user-visible latency before adding caching or memoization.

## Source files

- [index.html](index.html)

## Environment and run instructions

Open the scratch page and scroll until the section becomes visible.

## Expected result

The target changes to Lesson is visible.

## Exercise

Add a debounced input handler with a 200ms delay and clean up its pending timer.

## Check your approach

Clear the previous timer on each input, schedule the latest calculation, and clear the timer when the view is disposed.

## Watch for this

Animation frames are not a background job queue and can be paused in hidden tabs. Do not use them for durable scheduling.
