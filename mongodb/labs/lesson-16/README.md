# MongoDB — lesson 16: Covered queries and execution evidence

A covered query can answer from index keys without fetching full documents when all required fields and predicates permit it. Projections, the default _id inclusion, array behavior, and collation can change coverage. Read executionStats using realistic data rather than requiring one plan shape for a tiny teaching collection.

## Source files

- [explain.js](explain.js)

## Environment and run instructions

Run through mongosh and inspect queryPlanner plus executionStats.

## Expected result

An execution report is returned; a covered index plan is possible, but the optimizer may choose another plan for the tiny collection.

## Exercise

Compare the plan after also requesting a nonindexed description field.

## Check your approach

Add that field to the document and projection. A plan may need a document fetch because the index no longer contains every requested value.

## Watch for this

Do not force hints as a substitute for understanding the workload. Review plan stability after meaningful data or query changes.
