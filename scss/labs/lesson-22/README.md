# SCSS / Sass — lesson 22: Packaging a stable @forward API

A Sass package can expose a single forwarding entry point with prefixes that make its members clear to consumers. Hide or omit internal members, document configuration order, and preserve public names across compatible releases. Consumers should not depend on arbitrary deep private paths that may move during maintenance.

## Source files

- [design/_tokens.scss](design/_tokens.scss)
- [design/_panels.scss](design/_panels.scss)
- [design/_index.scss](design/_index.scss)
- [style.scss](style.scss)

## Environment and run instructions

Create the design directory and files, then run npx sass style.scss style.css.

## Expected result

The card receives 1.5rem padding and a .75rem radius.

## Exercise

Add a backwards-compatible alias before renaming a public mixin.

## Check your approach

Keep the old public wrapper delegating to the new implementation for a documented transition period, and deprecate it with a targeted warning if appropriate.

## Watch for this

A packaging change that alters emitted CSS order can change behavior even when the Sass member names stay the same.
