import { performance } from "node:perf_hooks";
const started = performance.now();
let checksum = 0;
for (let value = 0; value < 100000; value++) checksum += value;
const elapsed = performance.now() - started;
console.log(JSON.stringify({ event: "batch.complete", checksum, elapsedMs: Number(elapsed.toFixed(2)) }));
const memory = process.memoryUsage();
console.log(JSON.stringify({ event: "memory", heapUsed: memory.heapUsed, rss: memory.rss }));
