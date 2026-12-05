# React — lesson 24: Server rendering and hydration contracts

Server rendering produces initial HTML; hydration attaches React behavior to matching markup. The server and first client render must agree on content. This lab uses a shared component without JSX on the server and demonstrates its matching static output in a Vite-served document. It is a hydration exercise rather than a full production SSR server.

## Source files

- [src/App.mjs](src/App.mjs)
- [server.mjs](server.mjs)
- [src/client.jsx](src/client.jsx)
- [index.html](index.html)

## Environment and run instructions

Save these files in a separate Vite React scaffold. Run node server.mjs to inspect HTML, then npm run dev to hydrate the matching document.

## Expected result

The server command prints <h1>Study library</h1>; the browser hydrates that same heading.

## Exercise

Introduce a Date.now value during rendering and explain why hydration can mismatch.

## Check your approach

Server and browser render at different times. Serialize a shared initial value from the server or defer browser-only display until after hydration.

## Watch for this

Do not silence hydration warnings to hide arbitrary mismatches. They can attach behavior to an unexpected initial tree.
