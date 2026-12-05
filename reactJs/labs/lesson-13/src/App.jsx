import React from "react";
import { BrowserRouter, Routes, Route, Link, Outlet, useParams } from "react-router";
function Layout() { return <main><nav><Link to="/">Home</Link> <Link to="/lessons/modules">Modules</Link></nav><Outlet /></main>; }
function Lesson() { const { id } = useParams(); return <h1>Lesson: {id}</h1>; }
export default function App() {
  return <BrowserRouter><Routes>
    <Route element={<Layout />}>
      <Route index element={<h1>Study library</h1>} />
      <Route path="lessons/:id" element={<Lesson />} />
      <Route path="*" element={<h1>Not found</h1>} />
    </Route>
  </Routes></BrowserRouter>;
}
