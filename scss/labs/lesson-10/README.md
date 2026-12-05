# SCSS / Sass — lesson 10: Lists, control flow, and intentional code generation

Sass supports lists, maps, loops, and conditional rules during compilation. These features can eliminate repeated declarations, but unconstrained combinations can explode generated CSS. Define the exact small set needed by the interface. Use namespaced built-ins and inspect the resulting selector count.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

npx sass style.scss style.css

## Expected result

Twelve margin utility classes are generated; the debug output reports 4 list elements.

## Exercise

Estimate output before adding five responsive variants to every utility.

## Check your approach

Twelve utilities multiplied across five emitted variants can add sixty rules before accounting for base rules. Include only variants needed by actual components.

## Watch for this

A shorter SCSS file can produce a much larger CSS file. Source length is not an output-size metric.
