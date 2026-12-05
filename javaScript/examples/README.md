# JavaScript: Project: a modular study tracker

Build a tracker with an input form and checkboxes. tracker.js contains a pure update function; app.js manages browser state and events. The state is intentionally kept in memory, so reloading resets it. Open the provided project through the repository HTTP server.

## Requirements

Use a modern browser. Run lessons 01–04 and 06 in its developer console. Browser module and project lessons should use the local HTTP server described in the root README. Intermediate and advanced lessons may require additional dependencies, infrastructure, or configuration; each lab states its prerequisites.

## Run

Commands starting with `javaScript/examples` start at the repository root. If already in this directory, skip that `cd` line.

```text
Serve the repository root, then visit http://localhost:8000/javaScript/examples/.
```

## Expected result

Add Modules and Functions. Check Modules. The summary reads 1/2 completed.

## Exercise

Add a button to remove completed lessons.

This compact renderer rebuilds controls, which can move keyboard focus. A larger interface should update existing keyed nodes or restore focus.
