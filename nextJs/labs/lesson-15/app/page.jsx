import { cookies } from "next/headers";
import { chooseTheme } from "./actions.js";
export default async function Home() {
  const theme = (await cookies()).get("study-theme")?.value === "dark" ? "dark" : "light";
  return <main><p>Theme: {theme}</p><form action={chooseTheme}><select name="theme" defaultValue={theme}><option>light</option><option>dark</option></select><button>Apply</button></form></main>;
}
