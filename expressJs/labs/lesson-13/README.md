# Express — lesson 13: Sessions, cookies, and store ownership

express-session stores a session ID in a cookie and the session data in a server-side store. Use a secret from the runtime, disable unnecessary resaves, and avoid creating empty sessions. This localhost lab uses the default development store; production requires a shared supported store with expiration and a cookie policy matched to HTTPS and proxy topology.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

npm install express@5 express-session. Supply a random SESSION_SECRET through the environment. Run node server.mjs, then visit /visits twice with the same browser or a curl cookie jar.

## Expected result

The same session sees visits 1 then 2.

## Exercise

Add POST /logout using req.session.destroy and clear the matching cookie.

## Check your approach

Destroy the server-side session, handle the callback error, clear connect.sid with the same path/cookie attributes, and send 204.

## Watch for this

secure: false is for this loopback HTTP lab. Use secure cookies over HTTPS in production and replace MemoryStore.
