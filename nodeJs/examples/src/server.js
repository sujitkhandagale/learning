import { createServer } from "node:http";
import { listLessons } from "./catalog.js";

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method === "GET" && url.pathname === "/lessons") {
    res.writeHead(200);
    res.end(JSON.stringify(listLessons(url.searchParams.get("done") === "true")));
    return;
  }
  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});
server.listen(3000, "127.0.0.1", () => console.log("http://127.0.0.1:3000/lessons"));
