import React, { memo, useDeferredValue, useMemo, useState } from "react";
const items = Array.from({ length: 10000 }, (_, id) => `Lesson ${id}`);
const Results = memo(function Results({ query }) {
  const matching = useMemo(() => items.filter((item) => item.includes(query)), [query]);
  return <p>{matching.length} matching lessons</p>;
});
export default function App() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  return <main>
    <input aria-label="Search" value={query} onChange={(event) => setQuery(event.target.value)} />
    <div style={{ opacity: query !== deferredQuery ? 0.6 : 1 }}><Results query={deferredQuery} /></div>
  </main>;
}
