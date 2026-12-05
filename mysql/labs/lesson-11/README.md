# MySQL — lesson 11: Window functions and running totals

Window functions operate over a related set of rows while preserving each input row. PARTITION BY selects the group, ORDER BY defines sequence, and a frame specifies which rows contribute to frame-sensitive aggregates. Use a stable tie-breaker and an explicit ROWS frame when you intend a row-by-row running total.

## Source files

- [window.sql](window.sql)

## Environment and run instructions

Run against the unchanged foundation lessons table.

## Expected result

Course 1 has running totals 30 and 70; course 2 has 45. Promises ranks ahead of Modules by duration.

## Exercise

Find the longest lesson per course without discarding the other selected fields during ranking.

## Check your approach

Wrap the window query in a CTE and filter duration_rank = 1 in the outer SELECT.

## Watch for this

A window ORDER BY does not guarantee the final result order. Specify the outer order as well.
