export const runtime = "nodejs";
export async function GET() {
  const { createHash } = await import("node:crypto");
  const digest = createHash("sha256").update("study-library").digest("hex");
  return Response.json({ runtime: "nodejs", digest });
}
