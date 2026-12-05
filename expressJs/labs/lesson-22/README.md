# Express — lesson 22: Versioned contracts and OpenAPI descriptions

An API contract describes the external behavior independently of its storage implementation. OpenAPI can describe methods, paths, schemas, and responses in a machine-readable document. Version the contract when incompatible behavior changes, and test that the actual route conforms. The document below describes a minimal read endpoint; it does not generate the implementation.

## Source files

- [openapi.json](openapi.json)

## Environment and run instructions

Save openapi.json and inspect it with an OpenAPI-aware editor. Implement GET /v1/lessons with the described JSON response in the scratch Express app.

## Expected result

The contract describes an array of lesson objects and can be inspected without running the server.

## Exercise

Document a 400 error response and a query parameter for bounded size.

## Check your approach

Add a query parameter schema with integer minimum 1 and maximum 20, plus a 400 response schema with a required error string.

## Watch for this

Documentation drifts unless checked against implementation. Do not mark unimplemented routes or security requirements as completed.
