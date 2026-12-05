# MongoDB — lesson 14: Dates, TTL indexes, and expiry semantics

A TTL index can remove documents after a date-based expiry. With expireAfterSeconds zero, the indexed date states the expiry instant. Deletion runs in the background and is not immediate. Applications must reject an expired token or session based on its timestamp even while its stored document still exists.

## Source files

- [ttl.js](ttl.js)

## Environment and run instructions

Run through mongosh. Inspect the record immediately and again after the expiry time and a later TTL cleanup cycle.

## Expected result

The fresh session is returned before expiry. An application expiry filter stops matching after the timestamp, even if physical cleanup is delayed.

## Exercise

Use a separate collection for data with a different retention policy.

## Check your approach

Create its own date field and TTL index instead of overloading one retention rule across unrelated data types.

## Watch for this

TTL deletion is destructive by design. Keep this exercise in the dedicated practice collection.
