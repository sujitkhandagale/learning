# Node.js — lesson 14: Configuration validation and process boundaries

Environment variables are text and may be missing or malformed. Parse them once at startup, apply explicit defaults only where valid, and pass a typed configuration object to modules. Avoid reading mutable global environment state throughout business logic. Secrets should be supplied by the runtime and excluded from logs.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs

## Expected result

Listening configuration: 3000 (unless PORT is set)
4000

## Exercise

Test PORT="", PORT="-1", and PORT="65536".

## Check your approach

All three inputs fail validation; add independent assertions in node:test rather than silently falling back to 3000.

## Watch for this

A production application should validate permitted mode values too. Do not print an entire environment object to debug one setting.
