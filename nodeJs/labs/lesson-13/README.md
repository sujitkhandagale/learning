# Node.js — lesson 13: Filesystem consistency and atomic replacement

Writing a new file and renaming it into place can reduce the chance that readers see a partial snapshot. Put the temporary file on the same filesystem and serialize competing writers. Atomic replacement is not the same as crash durability: durability can also require syncing files and directory metadata and varies by platform.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs

## Expected result

12

## Exercise

Explain how two simultaneous writers could overwrite each other despite using rename.

## Check your approach

Each writer can create a full snapshot from an old version; the final rename wins. Serialize writes or use a database with concurrency control.

## Watch for this

Do not treat this demonstration as a cross-platform durable database. Test replacement and failure semantics on the target filesystem.
