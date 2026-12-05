# Express: Project: a modular CRUD API

Use a dedicated router for lesson CRUD and an app module for cross-cutting middleware. The server file starts the process. Follow the smoke-check sequence after installation. This learning project has no authentication and no persistent database.

## Requirements

Use Node.js 22+ and Express 5. Work in a scratch project with type: module. Run npm init -y, npm pkg set type=module, and npm install express@5 before lessons 01–07. Intermediate and advanced lessons may require additional dependencies, infrastructure, or configuration; each lab states its prerequisites.

## Run

Commands starting with `expressJs/examples` start at the repository root. If already in this directory, skip that `cd` line.

```text
cd expressJs/examples
npm install
npm start
# In another terminal:
curl -H "Content-Type: application/json" -d '{"title":"Routers"}' http://127.0.0.1:3000/lessons
curl http://127.0.0.1:3000/lessons
curl -X PATCH -H "Content-Type: application/json" -d '{"done":true}' http://127.0.0.1:3000/lessons/1
curl -i -X DELETE http://127.0.0.1:3000/lessons/1
```

## Expected result

POST creates id 1, GET lists it, PATCH marks it complete, DELETE responds with 204.

## Exercise

Extract storage functions into a separate repository module before connecting a database.

Data disappears on restart. Adding a database requires asynchronous error handling and tests for failed writes, not just replacing the array.
