# Next.js: Project: a full-stack study library

This project has a server-rendered home page, a client search component, dynamic lesson pages, and a read-only JSON API. The data module supplies all routes. Client filtering changes only the visible view; it does not mutate server data.

## Requirements

Use Node.js 22.12+ and Next.js 16 App Router with JavaScript. Keep the app directory at the project root. Examples use ordinary rendering without enabling Cache Components. The final project includes its own package.json. Intermediate and advanced lessons may require additional dependencies, infrastructure, or configuration; each lab states its prerequisites.

## Run

Commands starting with `nextJs/examples` start at the repository root. If already in this directory, skip that `cd` line.

```text
cd nextJs/examples
npm install
npm run dev
# Stop the dev server, then check the production build:
npm run build
npm start
```

## Expected result

The home page lists two lessons. Searching routing shows one. Detail links work, and /api/lessons returns both sample objects.

## Exercise

Add a third lesson and check the search, detail page, and API all reflect it.

This fixed-data example does not implement persistence or user accounts. A database connection belongs in server-only data access, not the client component.
