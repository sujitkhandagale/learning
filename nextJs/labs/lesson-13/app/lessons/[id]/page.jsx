import { notFound } from "next/navigation";
const lessons = { routing: { title: "App Router" } };
export async function generateMetadata({ params }) {
  const { id } = await params;
  const lesson = Object.hasOwn(lessons, id) ? lessons[id] : null;
  return { title: lesson ? `${lesson.title} | Study library` : "Lesson not found" };
}
export default async function Lesson({ params }) {
  const { id } = await params;
  const lesson = Object.hasOwn(lessons, id) ? lessons[id] : null;
  if (!lesson) notFound();
  return <h1>{lesson.title}</h1>;
}
