const lessons = [
  { id: 1, title: "Modules", done: true },
  { id: 2, title: "HTTP", done: false }
];
export function listLessons(doneOnly = false) {
  return lessons.filter((lesson) => !doneOnly || lesson.done)
    .map((lesson) => ({ ...lesson }));
}
