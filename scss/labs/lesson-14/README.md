# SCSS / Sass — lesson 14: Interpolation, @at-root, and boundary escape

Interpolation inserts values into selectors and other syntactic positions. @at-root controls which nesting context a rule leaves. These are powerful escape hatches for framework code, but a component usually benefits from ordinary shallow nesting. Explain the resulting selector rather than only the SCSS that generates it.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

npx sass style.scss style.css

## Expected result

The output contains .page .study-card and a separate global .study-card__badge rule.

## Exercise

Remove @at-root and compare the resulting badge selector.

## Check your approach

Without the escape, nesting retains the .page .study-card ancestry and changes the rule’s matching and specificity.

## Watch for this

Escaping component boundaries can create global collisions. Use it only when the global selector is part of an intentional API.
