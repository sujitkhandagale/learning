"use client";
import { useState } from "react";
import Link from "next/link";
export default function StudyList({ lessons }) {
  const [query, setQuery] = useState("");
  const visible = lessons.filter((lesson) => lesson.title.toLowerCase().includes(query.toLowerCase()));
  return <>
    <label htmlFor="search">Find a lesson</label>
    <input id="search" value={query} onChange={(event) => setQuery(event.target.value)} />
    <p aria-live="polite">{visible.length} lessons found</p>
    <ul>{visible.map((lesson) => <li key={lesson.id}><Link href={`/lessons/${lesson.id}`}>{lesson.title}</Link></li>)}</ul>
  </>;
}
