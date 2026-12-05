import express from "express";
import session from "express-session";
const secret = process.env.SESSION_SECRET;
if (!secret || secret.length < 32) throw new Error("Supply SESSION_SECRET with at least 32 characters");
const app = express();
app.use(session({ secret, resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: "strict", secure: false, maxAge: 600000 } }));
app.get("/visits", (req, res) => {
  req.session.visits = (req.session.visits ?? 0) + 1;
  res.set("Cache-Control", "no-store").json({ visits: req.session.visits });
});
app.listen(3000, "127.0.0.1");
