import React, { useRef, useImperativeHandle } from "react";
function StudyInput({ ref }) {
  const input = useRef(null);
  useImperativeHandle(ref, () => ({ focus: () => input.current?.focus() }), []);
  return <label>Study note <input ref={input} /></label>;
}
export default function App() {
  const field = useRef(null);
  return <main>
    <StudyInput ref={field} />
    <button onClick={() => field.current?.focus()}>Focus note</button>
  </main>;
}
