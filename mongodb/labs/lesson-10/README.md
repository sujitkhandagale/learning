# MongoDB — lesson 10: Array predicates and filtered positional updates

$elemMatch requires multiple conditions to hold within one array element. Separate dotted predicates can match different elements and produce surprising results. Filtered positional updates name which array elements may be changed. Validate the enclosing document and use arrayFilters to avoid replacing an entire array for one field change.

## Source files

- [arrays.js](arrays.js)

## Environment and run instructions

Run the separate file through mongosh against the practice server.

## Expected result

Streams becomes done: true; Types remains done: false.

## Exercise

Update only an element matching both its ID and level.

## Check your approach

Use arrayFilters: [{ "lesson.id": "streams", "lesson.level": "advanced" }] in the existing update.

## Watch for this

A bounded embedded array is important. Frequently updating huge arrays can create document contention and growth problems.
