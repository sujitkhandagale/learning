# MySQL — lesson 14: Triggers and audit records

A trigger runs as part of the statement that changes a table. It can record a small audit fact, but hidden cross-table behavior becomes difficult to operate when triggers do too much. OLD and NEW expose row values appropriate to the event. The audit write participates in the same transactional engine behavior as the original update.

## Source files

- [trigger.sql](trigger.sql)

## Environment and run instructions

Run once in the dedicated foundation practice database with trigger privileges. The DDL itself is not rolled back.

## Expected result

One audit row is visible inside the transaction; rollback removes the data change and that audit row.

## Exercise

Compare this database audit with an application event written in the same transaction.

## Check your approach

Use an explicit outbox/audit insert in service code when the operation needs richer context such as authenticated actor ID.

## Watch for this

Do not trust client-supplied actor fields as a verified audit identity. Trigger-based auditing also needs an operational retention plan.
