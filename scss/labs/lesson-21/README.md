# SCSS / Sass — lesson 21: Compile-time validation, diagnostics, and failure design

Reusable Sass APIs should validate the types and ranges they rely on. @error stops compilation, @warn reports a concern, and @debug supports local investigation. A failure message should identify the rejected value and the expected contract. Avoid suppressing diagnostics globally just to produce a successful build.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

npx sass style.scss style.css. Then try positive-space(0rem), positive-space(-1rem), and positive-space(2).

## Expected result

1rem compiles; the three invalid examples stop with the declared diagnostics.

## Exercise

Restrict the function to an explicit set of allowed length units.

## Check your approach

Use math.unit and an allowlist, or accept only approved token values if the design system should not permit arbitrary lengths.

## Watch for this

This function validates a simple contract, not every CSS dimension type. calc expressions and runtime custom properties need a separate API.
