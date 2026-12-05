import express from "express";
const app = express();
let ready = true, closing = false;
app.get("/live", (req, res) => res.json({ live: true }));
app.get("/ready", (req, res) => res.status(ready ? 200 : 503).json({ ready }));
app.get("/lessons", (req, res) => res.json([{ title: "Lifecycle" }]));
const server = app.listen(3000, "127.0.0.1");
function stop() {
  if (closing) return;
  closing = true; ready = false;
  const deadline = setTimeout(() => { server.closeAllConnections(); process.exitCode = 1; }, 5000);
  deadline.unref();
  server.close(() => { clearTimeout(deadline); console.log("HTTP drained"); });
}
process.on("SIGTERM", stop);
process.on("SIGINT", stop);
