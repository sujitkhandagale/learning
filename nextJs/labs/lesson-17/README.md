# Next.js — lesson 17: Internationalization and locale routes

A locale route makes a language or regional choice explicit in navigation. Validate the captured segment against supported values and use Intl for locale-specific number/date presentation. Translating messages, formatting data, and determining a user’s permitted content are separate concerns. This small lab uses fixed dictionaries and a fixed instant.

## Source files

- [app/[locale]/page.jsx](app/[locale]/page.jsx)

## Environment and run instructions

Add the route to a separate scaffold with a root layout. Visit /en-IN and /hi-IN, then try /unsupported.

## Expected result

Supported routes show their dictionary heading and formatted date; the unsupported locale produces 404.

## Exercise

Add language-switch links that preserve the lesson path and set localized metadata.

## Check your approach

Build each link from a known supported locale plus validated resource path. Generate language alternatives from the same supported-language registry.

## Watch for this

Do not interpolate arbitrary locale/path values into redirects. A complete locale setup also considers root document language and direction.
