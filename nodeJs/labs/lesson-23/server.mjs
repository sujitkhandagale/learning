import { createServer } from "node:http";
let ready = true;
let closing = false;
const server = createServer((req, res) => {
  res.writeHead(ready ? 200 : 503, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ready }));
});
server.listen(3000, "127.0.0.1");
function shutdown() {
  if (closing) return;
  closing = true;
  ready = false;
  const deadline = setTimeout(() => { server.closeAllConnections(); process.exitCode = 1; }, 5000);
  deadline.unref();
  server.close(() => { clearTimeout(deadline); console.log("Drained"); });
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
