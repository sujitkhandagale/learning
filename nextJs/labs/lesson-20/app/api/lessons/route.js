const lessons = Array.from({ length: 30 }, (_, index) => ({ id: index + 1, title: `Lesson ${index + 1}` }));
export async function GET(request) {
  const query = new URL(request.url).searchParams;
  const after = Number(query.get("after") ?? 0);
  const size = Number(query.get("size") ?? 5);
  if (!Number.isSafeInteger(after) || after < 0 || !Number.isInteger(size) || size < 1 || size > 20) {
    return Response.json({ error: "Invalid cursor or size" }, { status: 400 });
  }
  const candidates = lessons.filter((lesson) => lesson.id > after);
  const items = candidates.slice(0, size);
  return Response.json({ items, nextCursor: candidates.length > size ? items.at(-1).id : null });
}
