import express from "express";
const app = express();
app.set("etag", "strong");
app.get("/catalog", (req, res) => {
  res.set("Cache-Control", "public, max-age=60");
  res.json([{ id: 1, title: "HTTP caching" }]);
});
app.get("/account", (req, res) => {
  res.set("Cache-Control", "no-store");
  res.status(401).json({ error: "Authentication required" });
});
app.listen(3000, "127.0.0.1");
