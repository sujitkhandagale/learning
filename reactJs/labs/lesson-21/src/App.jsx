import React, { useSyncExternalStore } from "react";
let count = 0;
const listeners = new Set();
const subscribe = (listener) => { listeners.add(listener); return () => listeners.delete(listener); };
const getSnapshot = () => count;
const getServerSnapshot = () => 0;
function increment() { count += 1; listeners.forEach((listener) => listener()); }
export default function App() {
  const completed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <button onClick={increment}>{completed} completed</button>;
}
