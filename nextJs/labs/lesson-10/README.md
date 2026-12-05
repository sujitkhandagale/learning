# Next.js — lesson 10: Nested layouts, route groups, and parallel slots

A route group changes organization without adding a URL segment. A nested layout provides a shared shell. A parallel @slot passes an additional region to its parent layout; it is not an ordinary URL segment. default.jsx defines fallback slot content for unmatched state during a full reload. Intercepting routes build on these conventions for contextual detail overlays.

## Source files

- [app/dashboard/layout.jsx](app/dashboard/layout.jsx)
- [app/dashboard/page.jsx](app/dashboard/page.jsx)
- [app/dashboard/@activity/page.jsx](app/dashboard/@activity/page.jsx)
- [app/dashboard/@activity/default.jsx](app/dashboard/@activity/default.jsx)

## Environment and run instructions

Add these files to a separate App Router scaffold and visit /dashboard. Keep the required root layout.

## Expected result

The dashboard displays lessons and the activity region at the same URL.

## Exercise

Place dashboard inside an organizational (study) group without changing its URL.

## Check your approach

Move the directory to app/(study)/dashboard. The parenthesized group is omitted from the public path.

## Watch for this

Interception depth counts route segments, not every filesystem directory. Test both soft navigation and a direct reload for modal-route designs.
