# MongoDB — lesson 19: Replica sets and failure observation

A replica set provides redundancy and automatic primary election under its configured rules. Applications should use a topology-aware driver URI and expect transient failures during failover. A healthy member list does not prove backups or acceptable replication lag. Begin with read-only inspection in a disposable replica-set lab before testing controlled failures.

## Source files

- [replica.js](replica.js)

## Environment and run instructions

Run through mongosh connected to an authorized disposable replica set. A standalone server cannot supply rs.status successfully.

## Expected result

The script prints the configured members and server topology information.

## Exercise

Observe an administrator-led primary failover while a driver-based read loop reconnects.

## Check your approach

Record client errors, recovery time, and whether retries match the application’s read/write policy. Keep topology mutations outside this read-only script.

## Watch for this

Do not force elections, remove members, or change votes on a live deployment as a tutorial exercise.
