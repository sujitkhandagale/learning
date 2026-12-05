# SCSS / Sass — lesson 19: Cascade layers and specificity budgets

Cascade layers define an ordering among author style groups before selector specificity is compared within the relevant cascade rules. They can make design-system and utility overrides easier to reason about. Unlayered normal styles have different precedence than layered normal styles, and important declarations reverse layer ordering. Keep the policy explicit rather than scattering !important.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

Compile and apply class="button text-dark" to a button in a scratch HTML page.

## Expected result

The button keeps the component background and padding while using the utility text color.

## Exercise

Add an unlayered normal color rule and inspect its precedence.

## Check your approach

An unlayered normal author declaration can outrank normal layered declarations; decide whether third-party CSS should be placed in a layer instead.

## Watch for this

Do not memorize only the simple normal-layer case and then apply it to !important. Inspect the complete cascade when debugging an override.
