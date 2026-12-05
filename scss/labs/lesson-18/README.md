# SCSS / Sass — lesson 18: Container queries and responsive component boundaries

Viewport media queries respond to the browser viewport; container queries can respond to a containing element. This often fits reusable cards embedded in different layouts. Sass passes these CSS rules through while still letting you reuse tokens and mixins. Keep the container owner separate from the child whose layout changes.

## Source files

- [style.scss](style.scss)

## Environment and run instructions

Compile style.scss, then place a .course-card inside a .course-region in a modern browser. Resize the region independently of the viewport.

## Expected result

The card changes to a two-column layout when its named container reaches 32rem.

## Exercise

Place two regions of different widths on the same page.

## Check your approach

Give each its own size constraint and verify the same card component can choose different layouts at the same viewport width.

## Watch for this

A query container affects layout containment. Check intrinsic sizing and browser support for the component’s actual host layouts.
