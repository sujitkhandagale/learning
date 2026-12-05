# Next.js — lesson 09: Search parameters and URL-driven filters

Search parameters represent navigation state that can be shared in a URL. In the App Router version used here, await searchParams before reading its values. Validate each value because query parameters are untrusted input and may be repeated. A GET form naturally produces a navigable filter URL without a client state mirror.

## Source files

- [app/page.jsx](app/page.jsx)

## Environment and run instructions

Use a separate Next.js 16 JavaScript App Router scaffold with the root layout from lesson 01. Replace app/page.jsx and visit /?q=cache.

## Expected result

The page displays Caching and the search input retains cache.

## Exercise

Add a level parameter from a select control and validate it against three permitted values.

## Check your approach

Read one string value, check an allowlist such as foundation/intermediate/advanced, and derive the filtered collection from both validated options.

## Watch for this

Do not use raw search values as SQL identifiers, redirect destinations, or authorization decisions.
