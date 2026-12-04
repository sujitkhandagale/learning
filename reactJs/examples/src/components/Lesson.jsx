import React from "react";
export default function Lesson({ lesson, onToggle }) {
  return (
    <li><label>
      <input type="checkbox" checked={lesson.done} onChange={() => onToggle(lesson.id)} />
      {lesson.title}
    </label></li>
  );
}
