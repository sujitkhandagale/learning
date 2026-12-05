# SCSS / Sass — lesson 13: Content blocks and callback-style mixins

A mixin can wrap a caller-supplied content block and pass values into it. The using clause declares which arguments that block receives. This is useful for controlled theme or media contexts. Keep the abstraction’s emitted selector and at-rule structure clear so callers can predict the output.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

npx sass style.scss style.css

## Expected result

A [data-theme=dark] descendant card rule contains the selected text and background colors.

## Exercise

Add a light-theme include using the same mixin.

## Check your approach

Pass a dark foreground for the light theme and choose the light background in its content block.

## Watch for this

Content blocks use the caller’s lexical scope for ordinary variables. Pass needed mixin values explicitly rather than relying on hidden globals.
