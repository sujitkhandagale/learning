# Spring Boot — lesson 22: HTTP client deadlines and failure isolation

RestClient provides a synchronous web client. Configure connection and response-read timeouts on its underlying request factory. Inspect status handling and keep remote DTOs separate from local entities. Retry only when the operation and failure mode permit it; a timeout after sending a mutation does not prove the remote side did nothing.

## Source files

- [src/main/java/learning/advanced/RemoteCatalogClient.java](src/main/java/learning/advanced/RemoteCatalogClient.java)

## Environment and run instructions

Run the Node.js foundation project on port 3000. Call RemoteCatalogClient.lessons from a managed companion integration test or a temporary authorized service path.

## Expected result

The client returns the Node project’s JSON lesson list; an unavailable or slow remote service produces a bounded failure.

## Exercise

Inject the base URL from typed properties and test a slow stub server.

## Check your approach

Add a validated URI setting, use it in construction, and verify response timeouts with a controlled local stub.

## Watch for this

Retries, circuit breakers, and bulkheads require a workload policy and evidence. Do not add an infinite retry around this method.
