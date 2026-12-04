export function toggleLesson(lessons, id) {
  return lessons.map((lesson) =>
    lesson.id === id ? { ...lesson, done: !lesson.done } : lesson
  );
}
