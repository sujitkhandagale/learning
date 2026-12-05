# SCSS / Sass — lesson 09: Nested maps and token lookup contracts

A map can organize tokens by semantic role and scale. Namespaced map functions read, merge, and inspect those values. A lookup function should report a missing key instead of silently emitting an invalid declaration. Keep the data small and stable so consumers understand which choices belong to the design system.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

Use a separate lab folder with Dart Sass. Run npx sass style.scss style.css. The same compile command applies to later single-file SCSS labs.

## Expected result

The card has padding 1rem and border-radius .75rem.

## Exercise

Add a large spacing token and test an unknown key.

## Check your approach

Add large: 2rem under space. token(space, missing) should raise the declared compilation error.

## Watch for this

A token naming system is a public API. Renaming keys without compatibility can break every consuming stylesheet.
