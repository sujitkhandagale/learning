# Node.js — lesson 22: Package exports and CommonJS interoperability

The exports field describes which package entry points consumers can import by package name. It also supports conditions for distinct module formats. File extensions still identify explicit formats: .mjs is ESM and .cjs is CommonJS. Keep one shared implementation where practical to avoid duplicate singleton state in dual-package designs.

## Source files

- [package.json](package.json)
- [progress.js](progress.js)
- [index.js](index.js)
- [main.mjs](main.mjs)

## Environment and run instructions

Save all files together in a fresh directory. Run node main.mjs.

## Expected result

25

## Exercise

Add an internal.js file and attempt to import study-tools/internal.js.

## Check your approach

The package-name import fails because the path is not exported. A relative import within the package is a separate mechanism.

## Watch for this

exports controls package resolution, not a security sandbox. It does not prevent someone with filesystem access from reading a file.
