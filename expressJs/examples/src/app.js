import express from "express";
import lessons from "./lessons.js";
export const app = express();
app.use(express.json({ limit: "10kb" }));
app.use("/lessons", lessons);
app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status === 400 ? 400 : error.status === 413 ? 413 : 500;
  console.error(error.message);
  res.status(status).json({ error: status === 400 ? "Invalid JSON" : status === 413 ? "Body too large" : "Internal server error" });
});
