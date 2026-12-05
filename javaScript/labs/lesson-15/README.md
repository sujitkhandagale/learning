# JavaScript — lesson 15: URLs, history, and browser storage

URL and URLSearchParams encode structured URL data without manual concatenation. localStorage stores strings synchronously and is appropriate only for small nonsensitive preferences. History updates the address bar without loading a document; your application must update its own view in response. Persisted data still requires validation when read back.

## Source files

- [app.js](app.js)

## Environment and run instructions

Use a separate scratch HTML page served over HTTP. Load app.js with a module script and open the developer console.

## Expected result

dark and advanced are logged when storage is allowed; the page URL contains level=advanced.

## Exercise

Add a reset action that removes only this preference key.

## Check your approach

Use localStorage.removeItem("study-theme"); do not clear every key for the origin.

## Watch for this

Do not put access tokens or secrets in tutorial localStorage. Script-accessible storage is exposed to code executing in that origin.
