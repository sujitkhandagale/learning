# Node.js — lesson 15: Database drivers, pools, and prepared queries

A connection pool limits and reuses database connections. Create it at application startup rather than once per request, and close it during shutdown. Prepared execution binds values separately from SQL. This lab uses mysql2 and the tables from the MySQL foundation lessons; it requires a practice account and a reachable MySQL server.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

In this separate lab run npm init -y and npm install mysql2. Supply DB_USER and DB_PASSWORD through your environment, optionally DB_HOST and DB_PORT, seed the MySQL foundation dataset, then run node main.mjs. For TLS set DB_CA_FILE to your trusted CA PEM. A local practice server requiring RSA authentication can instead use DB_SERVER_PUBLIC_KEY_FILE, obtained through a trusted administrator or local server filesystem.

## Expected result

Modules, Promises with the unchanged practice seed.

## Exercise

Request course 2 and inspect the returned rows.

## Check your approach

Bind [2] instead of [1]; the unchanged seed returns Collections.

## Watch for this

Parameterized values do not parameterize table names or sort directions. Choose those from a server-controlled allowlist. Current mysql2 blocks untrusted RSA key retrieval by default. A pinned RSA key protects password exchange only; use TLS for remote connections to protect queries and results too. Never disable certificate verification. Parameterized values do not configure transport security.
