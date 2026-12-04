import { Router } from "express";
const router = Router();
let lessons = [];
let nextId = 1;
router.param("id", (req, res, next, value) => {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({ error: "Invalid id" });
  }
  req.lesson = lessons.find((item) => item.id === id);
  if (!req.lesson) return res.status(404).json({ error: "Lesson not found" });
  next();
});
router.get("/", (req, res) => res.json(lessons));
router.get("/:id", (req, res) => res.json(req.lesson));
router.post("/", (req, res) => {
  const title = req.body?.title;
  if (typeof title !== "string" || !title.trim() || title.trim().length > 100) {
    return res.status(400).json({ error: "title must contain 1–100 characters" });
  }
  const lesson = { id: nextId++, title: title.trim(), done: false };
  lessons.push(lesson);
  res.status(201).location(`/lessons/${lesson.id}`).json(lesson);
});
router.patch("/:id", (req, res) => {
  if (typeof req.body?.done !== "boolean") {
    return res.status(400).json({ error: "done must be boolean" });
  }
  req.lesson.done = req.body.done;
  res.json(req.lesson);
});
router.delete("/:id", (req, res) => {
  lessons = lessons.filter((item) => item.id !== req.lesson.id);
  res.status(204).end();
});
export default router;
