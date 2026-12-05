# Next.js — lesson 21: Runtime boundaries and server-only dependencies

Server rendering does not imply every deployment runtime exposes the same APIs. Node-oriented code such as filesystem access needs a Node-compatible runtime. Keep server-only modules out of the client import graph and avoid assuming local disk is durable across serverless instances. Use explicit runtime configuration only where the feature needs it.

## Source files

- [app/api/runtime/route.js](app/api/runtime/route.js)

## Environment and run instructions

Add the route to a separate Next.js scaffold and request /api/runtime.

## Expected result

The response identifies nodejs and includes a 64-character hexadecimal digest.

## Exercise

Explain how the feature would change in a runtime supporting only Web Crypto.

## Check your approach

Use crypto.subtle.digest with encoded bytes and format the result, or keep the Node route. Verify library compatibility rather than assuming imports will be polyfilled.

## Watch for this

Do not import this server module into a use client component. Public environment values and server secrets have different exposure rules.
