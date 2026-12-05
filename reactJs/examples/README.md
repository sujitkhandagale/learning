# React: Project: a component-based study tracker

The parent owns the collection and draft input. A child renders one lesson and reports toggle events. A derived summary avoids duplicated state. This complete Vite project is in examples/ and keeps its data in memory.

## Requirements

Use Node.js 22.12+ and npm. Lessons 02–07 run inside the Vite React scaffold from lesson 01; replace src/App.jsx for each standalone example. The final project is supplied separately in examples/. Intermediate and advanced lessons may require additional dependencies, infrastructure, or configuration; each lab states its prerequisites.

## Run

Commands starting with `reactJs/examples` start at the repository root. If already in this directory, skip that `cd` line.

```text
cd reactJs/examples
npm install
npm run dev
# To check the production build after stopping the server:
npm run build
```

## Expected result

Add Props and State, then check Props. The summary shows 1/2 completed.

## Exercise

Add a filter for all, active, and completed lessons without changing the source array.

A reload resets the sample state. Persisting data requires a separate storage decision and error handling.
