# SCSS / Sass — lesson 12: Selector functions and generated state rules

The selector module understands selector structure. It can combine compatible selectors and report when a combination is impossible. Use selector operations where an abstraction actually needs them; ordinary nesting is clearer for most component rules. Keep generated selectors visible in compiled-output review.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

npx sass style.scss style.css

## Expected result

The output contains .button and .button.is-active rules.

## Exercise

Try combining incompatible element selectors and inspect the returned value before interpolation.

## Check your approach

Use @debug selector.unify("button", "a"); it returns null because one element cannot be both element types.

## Watch for this

Selector generation can conceal specificity. Prefer a plain &:state or &.class rule when it already expresses the desired result.
