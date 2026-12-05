import { sessionUserId } from "../../../lib/session.js";
export async function GET() {
  const id = await sessionUserId();
  return id ? Response.json({ id }, { headers: { "Cache-Control": "no-store" } }) : Response.json({ error: "Unauthenticated" }, { status: 401 });
}
