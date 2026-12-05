# Node.js — lesson 19: Cryptographic password derivation and verification

A password verifier should derive a value with a password-specific function and a unique random salt. Compare equal-length derived buffers with timingSafeEqual. Store the salt and chosen work parameters with the hash. This isolated exercise demonstrates the mechanism; a login system also needs rate limits, account recovery, secure sessions, and an operational password policy.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs

## Expected result

true
false

## Exercise

Serialize the salt and hash to a record with a format version and explicit parameters.

## Check your approach

Encode the buffers as hex or base64, store N/r/p/key length and a version, and validate all decoded lengths before verification.

## Watch for this

Do not copy these teaching work parameters as a universal production policy. Benchmark a maintained password-hashing policy on your deployment hardware.
