# JavaScript — lesson 11: Map, Set, WeakMap, and identity

Map supports arbitrary keys and preserves insertion order. Set stores unique values. WeakMap accepts object keys without retaining those keys solely because they are in the map, making it suitable for metadata tied to object lifetimes. Objects are compared by identity rather than by equal-looking properties.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs or a browser console.

## Expected result

Sets
web, data
true
2

## Exercise

Deduplicate lesson objects by their id instead of object identity.

## Check your approach

Create new Map(items.map(item => [item.id, item])) and take its values; choose whether first or last occurrence should win.

## Watch for this

WeakMap cannot be enumerated and has no size property. Its contents must not be used as an observable cache inventory.
