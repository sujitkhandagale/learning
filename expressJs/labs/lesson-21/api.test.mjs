import test from "node:test";
import request from "supertest";
import express from "express";
function createApp() {
  const app = express();
  app.use(express.json());
  app.post("/lessons", (req, res) => {
    const title = req.body?.title;
    if (typeof title !== "string" || !title.trim()) return res.status(400).json({ error: "Title required" });
    res.status(201).json({ id: 1, title: title.trim() });
  });
  return app;
}
test("creates a normalized lesson", async () => {
  await request(createApp()).post("/lessons").send({ title: " Tests " }).expect(201, { id: 1, title: "Tests" });
});
test("rejects a blank title", async () => {
  await request(createApp()).post("/lessons").send({ title: " " }).expect(400, { error: "Title required" });
});
