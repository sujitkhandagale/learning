# SCSS / Sass — lesson 23: The modern JavaScript compiler API

The Sass JavaScript API provides compile and compileString, returning CSS and optional source-map data. Use the modern API for new integrations and resolve entry paths predictably. A source map is a separate artifact and needs a matching reference if the output should use it. Keep filesystem writing owned by the build script.

## Source files

- [style.scss](style.scss)
- [build.mjs](build.mjs)

## Environment and run instructions

In this separate lab run npm init -y and npm install --save-dev sass. Run node build.mjs from the lab directory.

## Expected result

style.css and style.css.map are written, and the script logs Compiled CSS and source map.

## Exercise

Compile two independent entry points with compileAsync and a bounded build workflow.

## Check your approach

Use the asynchronous API for each entry, map every source to an explicit output, and fail the build if any compilation fails.

## Watch for this

Do not silently mix legacy render options with the modern API. Their option names and return contracts are different.
