import React, { lazy, Suspense, useState } from "react";
const Report = lazy(() => import("./Report.jsx"));
export default function App() {
  const [open, setOpen] = useState(false);
  return <main>
    <button onClick={() => setOpen(true)}>Open report</button>
    {open && <Suspense fallback={<p role="status">Loading report…</p>}><Report /></Suspense>}
  </main>;
}
