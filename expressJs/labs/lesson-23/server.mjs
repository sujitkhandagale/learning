import express from "express";
import { randomUUID } from "node:crypto";
import { performance } from "node:perf_hooks";
const app = express();
app.use((req, res, next) => {
  const id = randomUUID(), started = performance.now();
  req.requestId = id;
  res.set("X-Request-ID", id);
  res.on("finish", () => console.log(JSON.stringify({
    requestId: id, method: req.method, route: req.route?.path ?? "unmatched",
    status: res.statusCode, durationMs: Number((performance.now() - started).toFixed(2))
  })));
  next();
});
app.get("/health", (req, res) => res.json({ status: "ok", requestId: req.requestId }));
app.listen(3000, "127.0.0.1");
