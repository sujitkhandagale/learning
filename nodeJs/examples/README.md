# Node.js: Project: a modular lessons API

Build a read-only API with a completed filter. The catalog module owns the data operation, the server owns HTTP parsing, and a test checks filtering without opening a port. The API uses in-memory sample data and intentionally does not persist changes.

## Requirements

Install a currently supported Node.js LTS release with npm. These examples target Node.js 22 or newer. Use .mjs for scratch lessons; the final project declares type: module. Intermediate and advanced lessons may require additional dependencies, infrastructure, or configuration; each lab states its prerequisites.

## Run

Commands starting with `nodeJs/examples` start at the repository root. If already in this directory, skip that `cd` line.

```text
cd nodeJs/examples
npm test
npm start
# In another terminal:
curl "http://127.0.0.1:3000/lessons?done=true"
```

## Expected result

[{"id":1,"title":"Modules","done":true}]

## Exercise

Add an optional title search parameter and a test for matching titles.

This project does not require npm install: it uses only built-in modules. Stop earlier servers before npm start.
