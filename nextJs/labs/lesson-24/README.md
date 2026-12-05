# Next.js — lesson 24: Production builds, static export, and deployment checks

A static export has no runtime server for request-dependent cookies, arbitrary dynamic routes, or mutations. A standalone build packages a server runtime with selected dependencies, but its static assets still need to be included. Choose the mode from actual feature requirements, then verify health, detail, API, and failure paths after deployment.

## Source files

- [next.config.mjs](next.config.mjs)

## Environment and run instructions

In a separate runtime-based Next.js scaffold run npm run build. Copy public into .next/standalone/public when it exists, and copy .next/static into .next/standalone/.next/static. Start with node .next/standalone/server.js.

## Expected result

The standalone server serves the built application when its static assets and runtime environment are present.

## Exercise

Build a separate purely static scaffold with output: "export" and compare its capabilities.

## Check your approach

Use only statically resolvable pages and supported export features, run next build, and serve out/. Keep this separate from the authenticated runtime labs.

## Watch for this

Do not bake production secrets into client bundles or build artifacts. Validate runtime configuration, HTTPS behavior, asset paths, and shutdown in the actual hosting environment.
