import React, { startTransition, useOptimistic, useState } from "react";
export default function App() {
  const [confirmed, setConfirmed] = useState(0);
  const [optimistic, addOptimistic] = useOptimistic(confirmed, (value, delta) => value + delta);
  const [error, setError] = useState("");
  function complete() {
    startTransition(async () => {
      addOptimistic(1);
      setError("");
      try {
        await new Promise((resolve) => setTimeout(resolve, 300));
        startTransition(() => setConfirmed((value) => value + 1));
      } catch {
        setError("Could not confirm completion");
      }
    });
  }
  return <main><button onClick={complete}>Complete lesson</button><p>{optimistic} completed {optimistic !== confirmed ? "(confirming)" : ""}</p><p role="status">{error}</p></main>;
}
