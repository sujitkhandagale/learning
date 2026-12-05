# SCSS / Sass — lesson 15: Units, calculations, and division

Sass tracks units in numeric calculations. math.div expresses arithmetic division explicitly. CSS calc can combine compatible runtime terms and custom properties that Sass cannot fully evaluate. Keep values in compatible units and avoid unit stripping that turns a meaningful size into an unexplained raw number.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

npx sass style.scss style.css

## Expected result

The column width is approximately 33.3333%; the content calculation retains var(--sidebar). Debug output is false.

## Exercise

Replace the three-column share with a four-column share.

## Check your approach

Use math.div(100%, 4), which produces 25%. Keep layout gaps and box sizing in the layout design rather than assuming four widths plus gaps always fit.

## Watch for this

A slash can also be CSS syntax. Do not mechanically replace every CSS slash with a Sass division function.
