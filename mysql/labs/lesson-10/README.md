# MySQL — lesson 10: CTEs and recursive traversal

A common table expression gives a name to a query result within one statement. A recursive CTE combines an initial row with a recursive member until the termination condition fails. Recursive traversal needs explicit bounds or cycle handling. The first member also influences column types, so longer recursive strings may need an explicit cast.

## Source files

- [cte.sql](cte.sql)

## Environment and run instructions

Run after the MySQL foundation seed. The sequence query needs no stored tables.

## Expected result

The first query returns lessons 1–6; the second returns course 1 with count 2 for the unchanged seed.

## Exercise

Traverse a parent-child topic table and add a maximum depth column.

## Check your approach

Carry depth through the recursive member and require depth < your chosen bound; track visited IDs when cycles are possible.

## Watch for this

The server recursion limit is a failure backstop, not a substitute for a correct termination condition.
