import express from "express";
const app = express();
const lessons = Array.from({ length: 30 }, (_, i) => ({ id: i + 1, title: `Lesson ${i + 1}` }));
app.get("/lessons", (req, res) => {
  const page = Number(req.query.page ?? 1);
  const size = Number(req.query.size ?? 5);
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(size) || size < 1 || size > 20) {
    return res.status(400).json({ error: "Invalid pagination" });
  }
  const offset = (page - 1) * size;
  res.json({ items: lessons.slice(offset, offset + size), page, size, total: lessons.length });
});
app.listen(3000, "127.0.0.1");
