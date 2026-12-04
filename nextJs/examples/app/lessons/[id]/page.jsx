import Link from "next/link";
import { notFound } from "next/navigation";
import { getLessons } from "../../../lib/lessons.js";
export default async function LessonPage({ params }) {
  const { id } = await params;
  const lesson = (await getLessons()).find((item) => item.id === id);
  if (!lesson) notFound();
  return <main><Link href="/">All lessons</Link><h1>{lesson.title}</h1><p>{lesson.summary}</p></main>;
}
