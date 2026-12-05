import React, { useId, useState } from "react";
function TitleField({ value, onChange, error }) {
  const id = useId();
  const errorId = `${id}-error`;
  return <div>
    <label htmlFor={id}>Lesson title</label>
    <input id={id} value={value} onChange={onChange} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />
    {error && <p id={errorId}>{error}</p>}
  </div>;
}
export default function App() {
  const [title, setTitle] = useState("");
  return <TitleField value={title} onChange={(event) => setTitle(event.target.value)} error={title.trim() ? "" : "Enter a title"} />;
}
