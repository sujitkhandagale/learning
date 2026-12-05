# Express — lesson 09: Pagination, filtering, and bounded queries

Collection endpoints need bounded work and deterministic order. Parse each query option once, reject unsupported shapes, and cap the requested page size. Offset pagination is simple but can drift under concurrent changes; cursor pagination is often better for large changing datasets. This lab uses a fixed ordered array so the behavior is easy to inspect.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

Initialize a separate Node project and install express@5. Run node server.mjs, then request /lessons?page=2&size=5.

## Expected result

The response contains IDs 6–10, page 2, size 5, and total 30.

## Exercise

Reject nonstring or repeated query options before numeric conversion.

## Check your approach

Check typeof req.query.page and size when provided; return 400 for arrays or objects rather than relying on Number coercion.

## Watch for this

A bounded result count does not guarantee a cheap database query. Pair pagination with indexes and execution-plan checks.
