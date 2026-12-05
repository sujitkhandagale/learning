# Next.js — lesson 15: Cookies, headers, and request-dependent rendering

cookies and headers are asynchronous request APIs in this version. Read cookies in server rendering, but write response cookies in a Server Action or Route Handler. A preference cookie is ordinary untrusted input, not proof of identity. Match caching behavior to whether a result depends on one request’s values.

## Source files

- [app/actions.js](app/actions.js)
- [app/page.jsx](app/page.jsx)

## Environment and run instructions

Use a separate ordinary App Router scaffold without Cache Components for this lab. Submit the preference form, then reload /.

## Expected result

The chosen theme label persists across reloads in the same browser.

## Exercise

Add a clear-preference action.

## Check your approach

Call (await cookies()).delete("study-theme") from a Server Action and ensure the next render uses the default.

## Watch for this

secure cookies require HTTPS in production. Do not disable that setting to work around an incorrect proxy or deployment configuration.
