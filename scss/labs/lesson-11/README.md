# SCSS / Sass — lesson 11: Placeholders and selector extension

A placeholder selector emits no CSS until another selector extends it. @extend changes selector relationships and can group rules rather than copying declarations like a mixin. That difference can produce broad selector combinations. Prefer mixins for configurable behavior and use extension only when selectors really share the same semantic category.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

npx sass style.scss style.css

## Expected result

The shared padding/border rule lists both notice classes, with separate success and warning colors.

## Exercise

Rewrite the shared declarations as a mixin and compare emitted CSS.

## Check your approach

Define @mixin notice and include it in both selectors. The declarations are emitted at each include instead of merging selector relationships.

## Watch for this

An extend inside a media context cannot extend a selector outside that context. Do not add !optional merely to hide an unintended missing selector.
