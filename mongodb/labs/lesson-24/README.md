# MongoDB — lesson 24: Backup restoration and least-privilege operations

Database tools can create a BSON archive and restore it into another namespace. A restoration drill should check document counts, indexes, validators, and application behavior. Different live topologies require different consistency procedures. Separately, give runtime, backup, restore, and admin identities only the permissions their task needs.

## Source files

- [roles.js](roles.js)

## Environment and run instructions

Use separately installed MongoDB Database Tools and authorized practice credentials. Ensure learning_restore_mongo is an empty disposable target. Run roles.js only as a separate approved admin exercise on the practice database.

## Expected result

The archive restores the selected namespaces into the restore database. The role inspection lists only the granted practice read privilege.

## Exercise

Compare getIndexes(), validators, counts, and a sample query between source and restored collections.

## Check your approach

Build a restoration checklist from the application’s invariants, then record recovery duration and archive/version details.

## Watch for this

A running replica set or sharded cluster may need a coordinated backup strategy. Do not infer production consistency from this standalone practice dump.
