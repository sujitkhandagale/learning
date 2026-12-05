# MongoDB — lesson 09: Access-pattern modeling: embedding and references

Embed values that have the same lifecycle and a bounded size; reference independently owned or unbounded data. A single-document update is atomic, so a well-chosen embedded boundary can simplify consistency. Avoid arrays that grow without limit and duplicated fields without an update policy. The advanced labs use their own database and named collections.

## Source files

- [model.js](model.js)

## Environment and run instructions

Save as model.js. With a practice server running, use mongosh "mongodb://127.0.0.1:27017" --file model.js. Run each later mongosh lab as its own file invocation.

## Expected result

The course document contains a bounded outline and settings object; a separate progress document belongs to learner-a.

## Exercise

Model an unbounded activity feed without appending every event to the course array.

## Check your approach

Use a separate activity collection with courseId, userId, occurredAt, and an index matching the feed filter/order.

## Watch for this

Duplicating course titles into progress documents can be useful, but needs an explicit snapshot or synchronization rule.
