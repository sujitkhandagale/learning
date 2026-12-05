import { snapshot } from "../lib/snapshot.js";
import { refreshSnapshot } from "./actions.js";
export default async function Home() {
  const value = await snapshot();
  return <main><p>{value.generatedAt}</p><form action={refreshSnapshot}><button>Mark snapshot stale</button></form></main>;
}
