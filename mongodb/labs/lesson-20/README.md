# MongoDB — lesson 20: Change streams and resumable consumers

Change streams expose supported database changes on replica sets and sharded deployments. A resume token tracks a stream position, but it is not a durable queue acknowledgement by itself. A robust consumer stores a resume position only after its side effect is durably handled and makes duplicate delivery safe. History availability limits how far a consumer can resume.

## Source files

- [changes.mjs](changes.mjs)

## Environment and run instructions

Install mongodb and connect to a disposable replica set. Run the script, then insert or update learning_advanced_mongo.stream_lessons from another client within 15 seconds.

## Expected result

The script prints the operation type and token for one observed change, then closes.

## Exercise

Persist the token after a durable idempotent handler succeeds and resume a fresh stream with resumeAfter.

## Check your approach

Use an acknowledged checkpoint store and deduplicate the target side effect. Handle an unavailable historical token with an explicit rebuild policy.

## Watch for this

updateLookup can observe a later version of a document after the event. It is not a guaranteed historical full-document snapshot for every update.
