# MySQL — lesson 19: Prepared statements and safe dynamic choices

Prepared statements bind values without interpreting them as SQL syntax. The SQL client supports PREPARE and EXECUTE, while application drivers normally expose their own parameterized execution API. Placeholders cannot stand for a table name, column name, or sort keyword. Choose those structural options from a trusted allowlist.

## Source files

- [prepared.sql](prepared.sql)

## Environment and run instructions

Run in one MySQL client session after the foundation seed.

## Expected result

Course 1 returns Modules and Promises; course 2 returns Collections.

## Exercise

Design a sort option supporting only title and id.

## Check your approach

Map an accepted application option to one of two constant SQL fragments. Reject any other option instead of concatenating an arbitrary user string.

## Watch for this

Escaping and parameterization are different approaches. Prefer the driver’s parameter binding for values.
