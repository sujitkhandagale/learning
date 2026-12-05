import { Suspense } from "react";
async function SlowReport() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return <section><h2>Report ready</h2><p>24 lessons</p></section>;
}
export default function Home() {
  return <main><h1>Study dashboard</h1>
    <p>This section does not wait for the report.</p>
    <Suspense fallback={<p role="status">Loading report…</p>}><SlowReport /></Suspense>
  </main>;
}
