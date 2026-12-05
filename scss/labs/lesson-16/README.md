# SCSS / Sass — lesson 16: Modern color spaces and derived palettes

Modern Sass color functions can operate in spaces such as OKLCH. Choosing a space makes the intended adjustment clearer than relying on legacy channel assumptions. A derived palette still needs contrast checks in its final background context. Do not assume that increasing perceived lightness automatically creates an accessible text color.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

Use Dart Sass 1.80+ and run npx sass style.scss style.css.

## Expected result

The compiler emits a base brand color, a darker hover color, and a light mixed surface.

## Exercise

Check the compiled button text contrast in both states.

## Check your approach

Evaluate the actual emitted colors against their backgrounds with a contrast tool, then adjust design tokens if the required contrast is not met.

## Watch for this

Modern color output may require a fallback for an older target browser set. Choose compatibility based on actual supported environments.
