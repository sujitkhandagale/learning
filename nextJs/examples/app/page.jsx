import StudyList from "../components/StudyList.jsx";
import { getLessons } from "../lib/lessons.js";
export default async function Home() {
  return <main><h1>Study library</h1><StudyList lessons={await getLessons()} /></main>;
}
