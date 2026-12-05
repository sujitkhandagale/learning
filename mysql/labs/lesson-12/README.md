# MySQL — lesson 12: Views and stable read models

A view stores a query definition rather than a snapshot of its results. It can simplify a read model and limit which columns an application sees. View permissions and SQL SECURITY choices require care; a view is not automatically a permission boundary. Keep selected columns explicit so an unrelated table change does not silently expose new data.

## Source files

- [view.sql](view.sql)

## Environment and run instructions

Run after the foundation schema with permission to create a practice view.

## Expected result

The unchanged seed reports JavaScript total 2/completed 1, Java 1/0, and SCSS 0/0.

## Exercise

Add a separate view of pending lesson titles only.

## Check your approach

Create a view selecting explicit id, course_id, and title columns where done = FALSE; inspect its result after an update.

## Watch for this

Views do not necessarily materialize or improve a slow query. Inspect the actual execution plan and underlying indexes.
