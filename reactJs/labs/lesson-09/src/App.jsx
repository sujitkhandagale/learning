import React, { useState } from "react";
function useCounter(initial = 0, maximum = 24) {
  const [count, setCount] = useState(initial);
  return {
    count,
    increment: () => setCount((value) => Math.min(maximum, value + 1)),
    reset: () => setCount(initial)
  };
}
export default function App() {
  const first = useCounter(0, 3);
  const second = useCounter(1, 3);
  return <main>
    <button onClick={first.increment}>First: {first.count}</button>
    <button onClick={second.increment}>Second: {second.count}</button>
    <button onClick={first.reset}>Reset first</button>
  </main>;
}
