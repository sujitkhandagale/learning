# MongoDB — lesson 13: Unwind, facets, and aggregation resource limits

$unwind expands an array into separate pipeline documents. $facet runs multiple subpipelines over the same incoming set, making it useful for a bounded page plus counts. Each stage changes the shape and size of data. Place selective filters early and understand memory/result limits rather than assuming an aggregation can return an unlimited report.

## Source files

- [facet.js](facet.js)

## Environment and run instructions

Run the script through mongosh.

## Expected result

page contains Aggregation, counts contains total 2, and tag counts include backend, data, and web.

## Exercise

Add an empty tags array and choose whether it should contribute an untagged bucket.

## Check your approach

Set preserveNullAndEmptyArrays in unwind if empty values must survive, then normalize the grouping key deliberately.

## Watch for this

A facet page is not an automatic consistency or pagination strategy for a large changing collection. Choose bounded inputs and inspect plans.
