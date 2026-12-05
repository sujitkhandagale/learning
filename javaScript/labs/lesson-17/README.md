# JavaScript — lesson 17: Errors, regular expressions, and internationalization

Validation decides whether input meets a contract; formatting decides how a valid value is shown. Regular expressions are useful for bounded formats, while Intl handles locale-specific presentation. Add context to errors using cause so a boundary can report a useful message without losing the original failure.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs or a browser console.

## Expected result

1,250
Use 1–4 digits

## Exercise

Allow one optional leading plus sign without allowing a minus sign.

## Check your approach

Use /^\+?\d{1,4}$/ and keep conversion explicit after validation.

## Watch for this

Avoid complex regular expressions over unbounded untrusted strings; pathological backtracking can block the main thread.
