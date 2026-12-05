import express from "express";
import { rateLimit } from "express-rate-limit";
const app = express();
const limiter = rateLimit({ windowMs: 60000, limit: 3, standardHeaders: "draft-8", legacyHeaders: false });
app.use("/practice", limiter);
app.get("/practice", (req, res) => res.json({ status: "ok" }));
app.listen(3000, "127.0.0.1");
