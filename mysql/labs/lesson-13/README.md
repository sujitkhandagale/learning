# MySQL — lesson 13: Stored procedures and declared error contracts

A stored procedure can own a repeatable database operation and return results or output parameters. Declare local variables and handlers before executable statements. SIGNAL communicates an intentional application-level failure. DELIMITER is a mysql client directive for sending a body containing semicolons; it is not SQL sent through a normal driver statement.

## Source files

- [procedure.sql](procedure.sql)

## Environment and run instructions

Create learning_advanced_mysql in lesson 09 first. Run this script once through the mysql client or an IDE that understands delimiter directives.

## Expected result

@percent is 25.00. Calling with total zero raises Invalid counts.

## Exercise

Add an exception handler to a different transactional procedure and rethrow after rollback.

## Check your approach

Use DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; RESIGNAL; END; before START TRANSACTION, and give that procedure clear transaction ownership.

## Watch for this

A procedure does not automatically create a transaction, and an application should not assume procedure calls are always atomic.
