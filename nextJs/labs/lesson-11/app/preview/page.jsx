export default async function Preview({ searchParams }) {
  const params = await searchParams;
  const title = typeof params.title === "string" ? params.title.slice(0, 100) : "Untitled";
  return <main><h1>{title}</h1><p>This is a preview, not a saved lesson.</p></main>;
}
