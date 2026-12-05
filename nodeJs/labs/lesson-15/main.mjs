import mysql from "mysql2/promise";
import { readFile } from "node:fs/promises";
const port = Number(process.env.DB_PORT ?? 3306);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid DB_PORT");
if (!process.env.DB_USER) throw new Error("Set DB_USER for your practice account");
const ca = process.env.DB_CA_FILE ? await readFile(process.env.DB_CA_FILE) : undefined;
const serverPublicKey = process.env.DB_SERVER_PUBLIC_KEY_FILE
  ? await readFile(process.env.DB_SERVER_PUBLIC_KEY_FILE) : undefined;
const pool = mysql.createPool({
  host: process.env.DB_HOST ?? "127.0.0.1",
  port,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: "learning_tutorial_mysql",
  ...(ca ? { ssl: { ca } } : {}),
  ...(serverPublicKey ? { serverPublicKey } : {}),
  connectionLimit: 4,
  waitForConnections: true,
  queueLimit: 20
});
try {
  const [rows] = await pool.execute("SELECT id, title FROM lessons WHERE course_id = ? ORDER BY id", [1]);
  console.log(rows.map((row) => row.title).join(", "));
} finally {
  await pool.end();
}
