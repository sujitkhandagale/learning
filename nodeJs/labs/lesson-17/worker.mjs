import { parentPort, workerData } from "node:worker_threads";
let total = 0;
for (let value = 1; value <= workerData.limit; value++) total += value;
parentPort.postMessage(total);
