import express from "express";
import cors from "cors";
const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true, methods: ["GET", "POST"] }));
app.get("/lessons", (req, res) => res.json([{ title: "CORS" }]));
app.listen(3000, "127.0.0.1");
