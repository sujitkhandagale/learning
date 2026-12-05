import express from "express";
import helmet from "helmet";
const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(express.json({ limit: "8kb" }));
app.post("/echo", (req, res) => {
  if (typeof req.body?.title !== "string" || req.body.title.length > 100) {
    return res.status(400).json({ error: "Invalid title" });
  }
  res.json({ title: req.body.title });
});
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status === 413 ? 413 : error.status === 400 ? 400 : 500;
  res.status(status).json({ error: status === 500 ? "Internal error" : "Invalid request body" });
});
app.listen(3000, "127.0.0.1");
