# MySQL — lesson 20: Roles, least privilege, and account boundaries

A database role groups privileges that can be assigned to accounts. Separate read-only reporting, application writes, migrations, and administration. A schema-scoped SELECT role does not need global administrative powers. Account provisioning, default role activation, network restrictions, and TLS should be handled through your controlled operational process.

## Source files

- [role.sql](role.sql)

## Environment and run instructions

Run only in a disposable practice server or an approved admin exercise with CREATE ROLE and GRANT privileges. Do not change an existing production account for this tutorial.

## Expected result

The displayed grants include SELECT on the practice schema for study_reader.

## Exercise

Plan a separate migration role and explain why the normal application should not hold it.

## Check your approach

Give schema-changing privileges to a controlled migration identity, keep them out of runtime credentials, and test the runtime identity’s permitted operations.

## Watch for this

A broad ALL PRIVILEGES grant is not a normal setup shortcut for an application. Verify what each deployment identity actually needs.
