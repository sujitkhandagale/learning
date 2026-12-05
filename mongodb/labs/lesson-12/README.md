# MongoDB — lesson 12: Lookup pipelines and reference joins

$lookup attaches related documents as an array. A pipeline lookup can match on a variable from the current document and project only needed foreign fields. Consider indexes on the foreign match field and the size of intermediate arrays. A join is a query tool, not a reason to copy an arbitrary relational model unchanged.

## Source files

- [lookup.js](lookup.js)

## Environment and run instructions

Run the file through mongosh.

## Expected result

The Web course contains a lessons array with the Routing title.

## Exercise

Keep a course with no matching lessons in the result.

## Check your approach

The lookup already produces an empty array for it. Avoid a later unwind that discards empty arrays unless that is intended.

## Watch for this

Inspect lookup performance with realistic cardinality. A small local result does not prove an efficient large join.
