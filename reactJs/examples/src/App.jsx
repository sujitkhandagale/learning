import React, { useState } from "react";
import Lesson from "./components/Lesson.jsx";
export default function App() {
  const [lessons, setLessons] = useState([]);
  const [title, setTitle] = useState("");
  function add(event) {
    event.preventDefault();
    const text = title.trim();
    if (!text || text.length > 100) return;
    const lesson = { id: crypto.randomUUID(), title: text, done: false };
    setLessons((current) => [...current, lesson]);
    setTitle("");
  }
  function toggle(id) {
    setLessons((current) => current.map((lesson) =>
      lesson.id === id ? { ...lesson, done: !lesson.done } : lesson
    ));
  }
  const completed = lessons.filter((lesson) => lesson.done).length;
  return (
    <main>
      <h1>Study tracker</h1>
      <form onSubmit={add}>
        <label htmlFor="title">Lesson title</label>
        <input id="title" value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={100} />
        <button>Add lesson</button>
      </form>
      <p aria-live="polite">{completed}/{lessons.length} completed</p>
      {lessons.length === 0 ? <p>Add your first lesson.</p> : (
        <ul>{lessons.map((lesson) => <Lesson key={lesson.id} lesson={lesson} onToggle={toggle} />)}</ul>
      )}
    </main>
  );
}
