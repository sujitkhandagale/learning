import express from "express";
const app = express();
app.set("trust proxy", "loopback");
app.get("/connection", (req, res) => {
  res.json({ ip: req.ip, protocol: req.protocol, secure: req.secure });
});
app.listen(3000, "127.0.0.1");
