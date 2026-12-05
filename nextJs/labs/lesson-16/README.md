# Next.js — lesson 16: Signed sessions and server-side authorization

A signed session token can prove that a trusted issuer created its claims, but it is not encrypted and needs expiry, issuer, audience, and algorithm validation. This module uses jose rather than implementing token cryptography. Issue a session only after a real authentication provider or password verifier has established identity, and check resource ownership independently before mutations.

## Source files

- [lib/session.js](lib/session.js)
- [app/api/me/route.js](app/api/me/route.js)

## Environment and run instructions

In a separate Next.js 16 scaffold run npm install jose server-only. Set a random SESSION_SECRET, save both files, and request /api/me without a session. Integrate creation only after a trusted authentication flow, from a Server Action or Route Handler.

## Expected result

An anonymous request returns 401. A valid session issued for an authenticated user returns its verified subject with no-store.

## Exercise

Add an ownership helper for a database lesson.

## Check your approach

Load the lesson on the server, call sessionUserId, and require the verified subject to match the stored owner or an independently verified privileged role.

## Watch for this

Signed tokens alone do not provide revocation, account lifecycle, CSRF policy, or permission freshness. Use a maintained authentication solution for a production account system.
