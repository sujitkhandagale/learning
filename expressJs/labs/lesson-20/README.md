# Express — lesson 20: Reverse proxies, HTTPS, and trusted forwarding

A reverse proxy may terminate HTTPS and forward requests over an internal connection. Express can use forwarding headers only when the connecting proxy is trusted. Configure trust for known proxy networks or hops that match every supported path. Overbroad trust lets clients influence protocol and IP values used by cookies, redirects, or limits.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

Run locally with express@5. Compare GET /connection with and without X-Forwarded-Proto: https from a loopback curl request.

## Expected result

The loopback forwarded request reports protocol https and secure true because this lab explicitly trusts that peer.

## Exercise

Explain what must change before using this behind a nonloopback ingress.

## Check your approach

Configure the ingress network or a validated trust function, prevent direct bypass to the backend, and test all request paths with the deployment team.

## Watch for this

A header indicating https does not encrypt a direct HTTP connection. TLS termination and backend access restrictions are separate controls.
