# JavaScript — lesson 24: IndexedDB and offline service workers

IndexedDB stores structured browser data asynchronously through transactions. A service worker controls requests within its registration scope and can serve cached application assets. These solve different problems: a cache contains request/response pairs, while an object store contains application records. Use a dedicated lab path so this worker does not control the tutorial library.

## Source files

- [app.js](app.js)
- [sw.js](sw.js)
- [index.html](index.html)

## Environment and run instructions

Serve this lab directory on localhost or HTTPS. Open it, reload once after worker activation, then use developer tools to simulate offline. Unregister this lab worker after the exercise.

## Expected result

The note write commits. After activation and a controlled reload, the cached lab can load offline.

## Exercise

Add a version-2 cache and delete only older study-lab cache names during activation.

## Check your approach

In an activate listener, wait for caches.keys(), filter names starting with study-lab- except the current name, and delete those caches. Handle database upgrades separately.

## Watch for this

Storage can be evicted and quota writes can fail. Offline support needs an explicit update and conflict strategy; this small lab is not a synchronization system.
