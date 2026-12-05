# MongoDB — lesson 21: Sharding and shard-key tradeoffs

Sharding distributes a collection across shards. A shard key affects write distribution, targeted queries, data movement, and operational complexity. Hashing a tenant ID spreads tenant values but can leave one very large tenant concentrated; a key missing from queries can require scatter-gather work. Choose from measured cardinality and traffic, not only from a convenient field.

## Source files

- [sharding.js](sharding.js)

## Environment and run instructions

Run only on an administrator-provisioned disposable sharded practice deployment through mongos with appropriate privileges. Do not apply it to an existing application collection.

## Expected result

The practice collection is sharded and an explain result reveals routing for the tenant query; exact shard placement depends on the lab.

## Exercise

Compare tenant-only and tenant-plus-time access patterns before proposing a compound key.

## Check your approach

Document cardinality, hot tenants, write distribution, common filters, and retention operations. Validate candidates using a representative load model.

## Watch for this

Sharding is an operational commitment, not a normal first optimization for a small collection.
