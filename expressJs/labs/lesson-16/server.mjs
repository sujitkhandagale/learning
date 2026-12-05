import express from "express";
import multer from "multer";
const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 65536, files: 1, fields: 0 } });
app.post("/imports", upload.single("catalog"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Missing catalog" });
  let data;
  try { data = JSON.parse(req.file.buffer.toString("utf8")); }
  catch { return res.status(400).json({ error: "Invalid JSON" }); }
  if (!Array.isArray(data) || data.length > 100 || data.some((item) => typeof item?.title !== "string" || item.title.length > 100)) {
    return res.status(400).json({ error: "Invalid catalog shape" });
  }
  res.json({ accepted: data.length });
});
app.use((error, req, res, next) => res.status(error.code === "LIMIT_FILE_SIZE" ? 413 : 400).json({ error: "Upload rejected" }));
app.listen(3000, "127.0.0.1");
