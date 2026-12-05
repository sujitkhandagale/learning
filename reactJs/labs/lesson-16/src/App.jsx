import React, { memo, useCallback, useMemo, useState } from "react";
const LessonList = memo(function LessonList({ lessons, onSelect }) {
  return <ul>{lessons.map((lesson) => <li key={lesson.id}><button onClick={() => onSelect(lesson.id)}>{lesson.title}</button></li>)}</ul>;
});
const source = [{ id: 1, title: "Memoization" }, { id: 2, title: "Profiling" }];
export default function App() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const visible = useMemo(() => source.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())), [query]);
  const select = useCallback((id) => setSelected(id), []);
  return <main><input aria-label="Search lessons" value={query} onChange={(event) => setQuery(event.target.value)} /><LessonList lessons={visible} onSelect={select} /><p>Selected: {selected}</p></main>;
}
