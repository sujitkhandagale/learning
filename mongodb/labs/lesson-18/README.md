# MongoDB — lesson 18: Read/write concerns and causal consistency

Write concern describes acknowledgement requirements; read concern describes visibility guarantees. Read preference chooses eligible members and does not by itself guarantee fresh data. A causally consistent session with suitable majority read/write concerns can preserve causal ordering across the session. The correct choice depends on durability, latency, and topology requirements.

## Source files

- [consistency.mjs](consistency.mjs)

## Environment and run instructions

Install mongodb in this separate Node lab and use a supported practice replica set through MONGODB_URI. Run node consistency.mjs.

## Expected result

The read in this session observes the completed lesson when the requested guarantees can be satisfied.

## Exercise

Document which screens require read-your-own-writes and which can tolerate stale analytics.

## Check your approach

Keep confirmation flows under a suitable causal or source-read policy, while separately evaluating lower-consistency reporting reads.

## Watch for this

Concern settings do not replace a transaction when several documents must change atomically.
