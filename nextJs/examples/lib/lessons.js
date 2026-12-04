const lessons = [
  { id: "routing", title: "App Router", summary: "Folders and page files define application routes." },
  { id: "components", title: "Server and Client Components", summary: "Place interaction behind a client boundary." }
];
export async function getLessons() {
  return lessons.map((lesson) => ({ ...lesson }));
}
