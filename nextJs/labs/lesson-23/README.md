# Next.js — lesson 23: Error instrumentation and observability

Instrumentation hooks initialize monitoring at process startup and can observe server request errors. Keep public error UI separate from internal diagnostic data. Record selected context, redact sensitive values, and use a reporting backend with an operational retention policy. A logging hook should not throw a second error or perform unbounded work while handling the first.

## Source files

- [instrumentation.js](instrumentation.js)

## Environment and run instructions

Add instrumentation.js to a separate Next.js 16 scaffold. Start it and trigger a controlled server-render error in a practice route.

## Expected result

A structured startup event and a structured request error are logged. Exact error context depends on where the failure occurred.

## Exercise

Add a latency histogram through your chosen monitoring backend without making user IDs metric labels.

## Check your approach

Use bounded route/status labels for metrics and retain request identifiers in logs or traces instead.

## Watch for this

Monitoring initialization is runtime-specific. Keep Node-only telemetry imports out of incompatible execution environments.
