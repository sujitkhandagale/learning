# SCSS / Sass — lesson 20: Runtime themes with CSS custom properties

Sass variables are evaluated during compilation. CSS custom properties remain in the browser cascade and can change with a data attribute or media preference. Combine the two when Sass owns a token map and the UI needs runtime theme switching. Choose semantic roles instead of exposing a color name everywhere.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

Compile and wrap a card in an element with data-theme="light". Change that attribute to dark in developer tools.

## Expected result

The card colors switch immediately using the same compiled stylesheet.

## Exercise

Add a theme preference control with a fallback when storage is unavailable.

## Check your approach

Set a root data attribute from validated light/dark values; persist only the harmless preference and catch storage failures.

## Watch for this

Runtime theming still needs contrast and focus-state checks for each combination. Tokens alone do not establish accessibility.
