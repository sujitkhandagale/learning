# Next.js — lesson 20: Cursor pagination and validated route handlers

A cursor represents a position in an ordered collection rather than a numeric page offset. Validate it, use a stable tie-breaker, and return the next cursor from the last item in the result. This small in-memory example uses increasing integer IDs; a real database query needs an index matching the order and filter.

## Source files

- [app/api/lessons/route.js](app/api/lessons/route.js)

## Environment and run instructions

Save in a separate scaffold and request /api/lessons?after=5&size=5.

## Expected result

Items have IDs 6–10 and nextCursor is 10.

## Exercise

Use a database cursor ordered by created_at and id.

## Check your approach

Filter lexicographically on both values, order by both in the same direction, and encode a validated cursor containing both fields.

## Watch for this

A cursor is not a permission token. Apply owner and visibility filters before pagination, not after sending a shared page.
