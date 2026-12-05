self.addEventListener("message", (event) => {
  const values = new Uint32Array(event.data);
  const total = values.reduce((sum, value) => sum + value, 0);
  self.postMessage(total);
});
