import express from "express";
import session from "express-session";
import { randomBytes, scryptSync, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
const secret = process.env.SESSION_SECRET, password = process.env.DEMO_PASSWORD;
if (!secret || secret.length < 32 || !password) throw new Error("Set SESSION_SECRET and DEMO_PASSWORD");
const salt = randomBytes(16);
const expected = scryptSync(password, salt, 64);
const derive = promisify(scrypt);
const app = express();
app.use(express.json({ limit: "4kb" }));
app.use(session({ secret, resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: "strict", secure: false } }));
app.post("/login", async (req, res) => {
  const candidate = req.body?.password;
  if (typeof candidate !== "string" || candidate.length > 200) return res.sendStatus(400);
  const actual = await derive(candidate, salt, 64);
  if (!timingSafeEqual(actual, expected)) return res.status(401).json({ error: "Invalid credentials" });
  await new Promise((resolve, reject) => req.session.regenerate((error) => error ? reject(error) : resolve()));
  req.session.user = { id: "practice-user", role: "student" };
  await new Promise((resolve, reject) => req.session.save((error) => error ? reject(error) : resolve()));
  res.json({ authenticated: true });
});
app.get("/me", (req, res) => req.session.user ? res.json(req.session.user) : res.sendStatus(401));
app.listen(3000, "127.0.0.1");
