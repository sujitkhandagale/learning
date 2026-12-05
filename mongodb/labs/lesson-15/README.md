# MongoDB — lesson 15: Compound, partial, and unique index design

A compound index orders several fields. A unique index enforces an invariant among indexed keys. A partial index includes only documents matching a declared condition, so its uniqueness or performance guarantees apply only to that subset. Query plans can use a partial index only when doing so preserves the query’s required results.

## Source files

- [partial.js](partial.js)

## Environment and run instructions

Run on a practice server supporting the shown partial-index expression. Use this dedicated collection only.

## Expected result

The active query returns active-a, while archived-a coexists with the same email.

## Exercise

Try adding another active account with the same email.

## Check your approach

The unique index rejects the conflicting write. Handle duplicate-key errors as a business conflict rather than retrying indefinitely.

## Watch for this

Email comparison rules, normalization, and collation are separate design choices. Do not assume this example defines a complete account identity policy.
