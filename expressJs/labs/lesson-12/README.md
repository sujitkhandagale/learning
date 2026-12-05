# Express — lesson 12: Security headers, input limits, and public errors

Security headers constrain how browsers handle responses. Helmet provides a maintained baseline, while each application must still validate input, enforce authorization, and define a useful content policy. Limit request bodies before parsing and return stable public failures instead of exposing stack traces. These controls address different boundaries.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

npm install express@5 helmet
node server.mjs
# Inspect headers with curl -i http://127.0.0.1:3000/

## Expected result

Helmet response headers are present, including on the normal unmatched-path response. Valid POST /echo requests return the selected title.

## Exercise

Send malformed JSON and an oversized body and compare statuses.

## Check your approach

Malformed JSON receives 400; a body beyond the configured byte limit receives 413.

## Watch for this

Default CSP may need adjustment for an HTML application. Keep development allowances separate from the production policy.
