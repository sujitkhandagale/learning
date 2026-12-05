# Next.js — lesson 11: Validated form Actions and redirects

A Server Action can process form data on the server and redirect after validation. A server directive is not authorization; every mutation must verify the current user and permission. This lab previews a validated title in a URL and deliberately makes no persistent write, so the request lifecycle can be learned before connecting storage.

## Source files

- [app/actions.js](app/actions.js)
- [app/page.jsx](app/page.jsx)
- [app/preview/page.jsx](app/preview/page.jsx)

## Environment and run instructions

Add the files to a separate Next.js 16 scaffold and submit a title from /.

## Expected result

The browser navigates to /preview with an encoded title, which is displayed as escaped text.

## Exercise

Return expected validation failures through useActionState instead of throwing a generic error.

## Check your approach

Define an action accepting previousState and formData, return a structured field error, and connect it to a Client Component form with pending state.

## Watch for this

Use a real database and server-side ownership checks for saving. Process memory and URL state are not durable persistence.
