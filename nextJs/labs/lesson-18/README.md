# Next.js — lesson 18: Proxy routing and response headers

Next.js 16 uses the proxy file convention for request interception. A proxy can add response headers or make narrow routing decisions. Keep its matcher explicit and avoid broad expensive work on every static asset. Even if a proxy redirects unauthenticated navigation, protected data and Server Actions must enforce their own authorization.

## Source files

- [proxy.js](proxy.js)

## Environment and run instructions

Add proxy.js to a Next.js 16 scaffold that has /lessons. Request /old-lessons and inspect /lessons response headers.

## Expected result

/old-lessons redirects to /lessons, and matching requests receive X-Study-Route: library.

## Exercise

Add a request identifier as an upstream request header instead of exposing all request headers back to the client.

## Check your approach

Clone request.headers, set a server-generated identifier, and use NextResponse.next({ request: { headers } }); return only selected response headers.

## Watch for this

Do not forward secrets or arbitrary internal headers to external services. Proxy behavior depends on the deployment runtime.
