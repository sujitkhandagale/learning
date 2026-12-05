# JavaScript — lesson 22: Safe DOM updates, URL validation, and CSP

Text insertion and URL assignment are different security contexts. textContent displays untrusted text without interpreting HTML. For navigable URLs, parse and allow only the protocols your feature supports. Content Security Policy is an additional browser-enforced boundary delivered by the server; it does not replace safe DOM construction.

## Source files

- [index.html](index.html)

## Environment and run instructions

Open the scratch page. The destination file is illustrative; test the rendered link and console behavior.

## Expected result

The visible link text is <Study safely>. Calling lessonLink with javascript:alert(1) throws Unsupported protocol.

## Exercise

Move the inline script to app.js and serve a CSP allowing scripts only from the same origin.

## Check your approach

Use a module script src="./app.js" and a server header Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'.

## Watch for this

An HTTP(S) protocol check does not enforce an allowed destination host. Add a host allowlist when the feature requires one.
