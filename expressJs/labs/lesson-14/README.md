# Express — lesson 14: Login verification and session regeneration

A successful login should verify a password derivation and rotate the session ID before attaching the authenticated identity. This local-only example creates one ephemeral practice account from an environment password. It demonstrates the transition rather than providing account provisioning, recovery, CSRF middleware, or a production store.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

Install express@5 and express-session in a separate lab. Set SESSION_SECRET and DEMO_PASSWORD, run node server.mjs, then POST JSON {"password":"your practice value"} to /login with a cookie jar. Request /me with that jar.

## Expected result

A correct password returns authenticated: true; /me returns the practice identity. A wrong password returns 401.

## Exercise

Add the limiter from lesson 17 to /login and reject untrusted browser origins before state-changing session requests.

## Check your approach

Mount a dedicated login rate limiter before the route and add an origin/CSRF policy suitable for your same-site application. Keep authentication and CSRF checks separate.

## Watch for this

This loopback demo omits production account and session infrastructure. Do not deploy it as an authentication service.
