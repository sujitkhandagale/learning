import { preview } from "./actions.js";
export default function Home() {
  return <main><form action={preview}><label>Title <input name="title" required maxLength={100} /></label><button>Preview</button></form></main>;
}
