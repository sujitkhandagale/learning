import { getLessons } from "../../../lib/lessons.js";
export async function GET() {
  return Response.json(await getLessons());
}
