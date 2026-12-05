import React, { useEffect, useState } from "react";
function loadTopic(id) {
  return new Promise((resolve) => setTimeout(() => resolve(`Topic ${id}`), id === 1 ? 500 : 50));
}
export default function App() {
  const [id, setId] = useState(1);
  const [result, setResult] = useState("Loading");
  useEffect(() => {
    let ignore = false;
    setResult("Loading");
    loadTopic(id).then((value) => { if (!ignore) setResult(value); });
    return () => { ignore = true; };
  }, [id]);
  return <main><button onClick={() => setId((value) => value === 1 ? 2 : 1)}>Switch topic</button><p role="status">{result}</p></main>;
}
