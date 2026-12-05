# Express — lesson 11: CORS and credentialed browser requests

CORS determines whether a browser exposes a cross-origin response to JavaScript. It does not prevent nonbrowser clients from making requests and does not authenticate users. For credentialed requests, use an explicit trusted origin and a compatible cookie policy. Register middleware before the relevant routes so it also handles preflight requests.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

npm install express@5 cors
node server.mjs
# Another terminal:
curl -i -H "Origin: http://localhost:5173" http://127.0.0.1:3000/lessons

## Expected result

The response includes Access-Control-Allow-Origin: http://localhost:5173 and Access-Control-Allow-Credentials: true.

## Exercise

Send the same request with a different Origin and explain the browser result.

## Check your approach

The response still allows only the configured trusted origin, so a browser page at another origin cannot read it through CORS. curl is not restricted by browser CORS enforcement.

## Watch for this

Using a wildcard origin with credentials is not a valid credentialed CORS policy.
