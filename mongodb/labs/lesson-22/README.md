# MongoDB — lesson 22: Validation migrations and versioned documents

Changing a validator changes future write checks; it does not automatically backfill old documents. An expand-and-contract migration can first add compatible readers, then backfill a versioned field, verify invariants, and tighten validation. moderate and strict validation have different behavior for pre-existing invalid documents. Use an explicit migration plan rather than bypassing validation globally.

## Source files

- [migration.js](migration.js)

## Environment and run instructions

Run through mongosh in the dedicated advanced database. Review all existing types before using the same pattern on real data.

## Expected result

The missing-done count becomes zero, and future writes must meet the version-2 validator.

## Exercise

Handle existing done values stored as strings without silently converting arbitrary values.

## Check your approach

Inventory the actual values, define an allowlisted conversion, migrate in bounded batches, and verify the full schema before tightening rules.

## Watch for this

A missing-field count is only one invariant. This small seed does not prove that every existing document has valid field types.
