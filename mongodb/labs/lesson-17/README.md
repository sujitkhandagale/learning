# MongoDB — lesson 17: Multi-document transactions with the official driver

A multi-document transaction requires a supported replica set or sharded deployment. The driver’s withTransaction helper can retry its callback, so avoid external side effects inside it. Pass session to every operation and run transaction operations sequentially. Model a single-document atomic boundary first when it naturally fits the domain.

## Source files

- [transaction.mjs](transaction.mjs)

## Environment and run instructions

Node.js 22+: npm install mongodb. Supply MONGODB_URI for a disposable replica-set practice deployment, then node transaction.mjs. This does not work on an ordinary standalone server.

## Expected result

On a supported deployment the script logs Committed lesson and event.

## Exercise

Force a failure between the two writes and confirm neither transaction write commits.

## Check your approach

Throw before the event operation inside the callback, inspect the lesson from another connection after failure, and distinguish the earlier seed from the transaction update.

## Watch for this

Do not use Promise.all inside a transaction callback. Handle session lifetime and bounded retry time according to the driver contract.
