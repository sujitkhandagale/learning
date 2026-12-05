import { Worker } from "node:worker_threads";
const result = await new Promise((resolve, reject) => {
  const worker = new Worker(new URL("./worker.mjs", import.meta.url), { workerData: { limit: 100000 } });
  worker.once("message", resolve);
  worker.once("error", reject);
  worker.once("exit", (code) => { if (code !== 0) reject(new Error(`Worker exited ${code}`)); });
});
console.log(result);
