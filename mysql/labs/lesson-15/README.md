# MySQL — lesson 15: JSON columns and indexed generated values

A JSON column stores structured data with database validation of its JSON syntax. Generated columns can expose selected scalar paths for ordinary indexing. Decide which fields deserve normal columns and constraints rather than treating JSON as a place for every property. Document missing-field and type behavior.

## Source files

- [json.sql](json.sql)

## Environment and run instructions

Run once after creating learning_advanced_mysql in lesson 09.

## Expected result

The row reports id 1, level advanced, and title JSON queries.

## Exercise

Insert a resource without level and inspect the generated value.

## Check your approach

A missing path yields SQL NULL through this expression. Add a constraint if the application requires the field.

## Watch for this

Valid JSON syntax does not guarantee an application-valid document. Validate required properties and expected types separately.
