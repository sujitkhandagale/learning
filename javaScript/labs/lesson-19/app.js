const worker = new Worker("./worker.js", { type: "module" });
const values = new Uint32Array([10, 20, 30]);
worker.addEventListener("message", (event) => {
  console.log(event.data);
  worker.terminate();
});
worker.addEventListener("error", (event) => { console.error(event.message); worker.terminate(); });
worker.postMessage(values.buffer, [values.buffer]);
console.log(values.byteLength);
