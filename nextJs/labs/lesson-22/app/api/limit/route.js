export async function GET(request) {
  const value = Number(new URL(request.url).searchParams.get("size") ?? 5);
  if (!Number.isInteger(value) || value < 1 || value > 20) return Response.json({ error: "Invalid size" }, { status: 400 });
  return Response.json({ size: value });
}
