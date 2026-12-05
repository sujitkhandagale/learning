# SCSS / Sass — lesson 17: Configurable themes and private module members

A module can provide configurable public defaults while keeping implementation variables private with a leading hyphen or underscore. Configure the module before it is first loaded. Consumer overrides should be limited to values the library explicitly supports. This keeps the design system evolvable without every internal variable becoming a public promise.

## Source files

- [_theme.scss](_theme.scss)
- [style.scss](style.scss)

## Environment and run instructions

Save both files together. Run npx sass style.scss style.css.

## Expected result

The card receives a purple one-pixel border and a 1rem radius.

## Exercise

Attempt to access theme.$-border-width from the consumer and read the compile error.

## Check your approach

The private member is not accessible through @use. Expose a new supported configuration option only if callers have a real need.

## Watch for this

Multiple imports cannot independently configure the same already-loaded module in one compilation. Plan the module entry point.
