# Express — lesson 15: Authorization, roles, and resource ownership

Authentication establishes identity; authorization decides what that identity may do. Enforce permission at the service or resource boundary on every request. Never take an owner ID or role supplied by the client as proof. A pure policy function is easy to test and can be shared by routes and background workflows.

## Source files

- [policy.mjs](policy.mjs)
- [policy.test.mjs](policy.test.mjs)

## Environment and run instructions

node --test policy.test.mjs. In a route using lesson 14, pass req.session.user and the server-loaded lesson to mayEdit before mutating.

## Expected result

Three policy tests pass. A denied authenticated mutation should produce the application’s 403 policy response.

## Exercise

Add a test for an admin and a rule restricting archived resources.

## Check your approach

Test mayEdit({ role: "admin" }, lesson). For archived resources, add an explicit early denial or a separate permission that matches the product rule.

## Watch for this

Choose consistently whether forbidden resource existence is disclosed as 403 or hidden as 404. A client-side disabled button is not enforcement.
