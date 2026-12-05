# SCSS / Sass — lesson 24: Output budgets, source maps, and regression review

A styling build should fail on compilation errors and inspect the resulting artifact rather than only source syntax. Check size growth, repeated selectors, public token contracts, browser compatibility, and representative UI states. Source maps aid diagnosis but may expose source details; choose their production distribution policy deliberately.

## Source files

- [style.scss](style.scss)
- [check.mjs](check.mjs)

## Environment and run instructions

Install sass in this separate Node lab and run node check.mjs. Also inspect the compiled stylesheet on representative desktop and mobile pages.

## Expected result

The contract passes and reports a small variable byte count under the declared budget.

## Exercise

Add a theme variant and review the output-size change before raising the budget.

## Check your approach

Compare generated output and determine whether the new rules are needed. Increase a measured budget only with an explicit reason.

## Watch for this

Compilation and a size test cannot prove visual or accessibility correctness. Use representative browser checks for focus, layout, theming, and reduced motion.
