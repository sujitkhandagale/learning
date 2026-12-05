import express from "express";
const app = express();
app.get("/events", (req, res) => {
  res.set({ "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
  res.flushHeaders();
  let blocked = false;
  let sequence = 0;
  res.on("drain", () => { blocked = false; });
  const timer = setInterval(() => {
    if (blocked || res.destroyed) return;
    blocked = !res.write(`id: ${++sequence}\ndata: ${JSON.stringify({ tick: sequence })}\n\n`);
  }, 1000);
  res.on("close", () => clearInterval(timer));
});
app.listen(3000, "127.0.0.1");
