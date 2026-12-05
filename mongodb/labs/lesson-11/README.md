# MongoDB — lesson 11: Bulk writes, upserts, and repeatable imports

bulkWrite groups multiple write models in one request. Upsert inserts when the filter finds no record, but uniqueness still needs an index that matches the intended identity. ordered controls whether later operations continue after an error; it does not make the whole batch a transaction. Repeatability requires deterministic identities and carefully chosen update operators.

## Source files

- [bulk.js](bulk.js)

## Environment and run instructions

Run through mongosh and rerun to compare the write result counters.

## Expected result

The first fresh run upserts two documents; later runs match two without adding duplicates.

## Exercise

Introduce one invalid write in an unordered batch and inspect partial success.

## Check your approach

Use a separate scratch collection, catch the bulk write error, and inspect its per-operation results before deciding what to retry.

## Watch for this

Unordered batches can partially succeed. Do not retry the entire input blindly when operations are not idempotent.
