# Node.js — lesson 24: Diagnostics, profiling, and deployment budgets

A process needs measurable latency, error rate, memory, and readiness signals. perf_hooks provides high-resolution timing; process.memoryUsage provides memory categories. Use the inspector or CPU profiles for diagnosis and choose memory limits from measured load. Process flags do not replace bounded queues or downstream deadlines.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs
# To write a CPU profile for inspection:
node --cpu-prof main.mjs
# To debug a scratch process locally:
node --inspect=127.0.0.1:9229 main.mjs

## Expected result

A batch event reports checksum 4999950000, followed by memory measurements. Timing and memory vary by machine.

## Exercise

Add a workload with a bounded cache and compare retained memory after repeated batches.

## Check your approach

Limit cache entries explicitly, measure after a representative warmup, and inspect a heap profile if retained objects continue to grow.

## Watch for this

Keep the debugger bound to loopback. A debugger endpoint permits powerful process access and must not be exposed publicly.
