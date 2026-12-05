import React, { useActionState } from "react";
async function save(previous, formData) {
  const title = String(formData.get("title") ?? "").trim();
  if (!title || title.length > 100) return { message: "Use 1–100 title characters" };
  await new Promise((resolve) => setTimeout(resolve, 200));
  return { message: `Saved ${title}` };
}
export default function App() {
  const [state, action, pending] = useActionState(save, { message: "" });
  return <form action={action}>
    <label>Title <input name="title" required maxLength={100} /></label>
    <button disabled={pending}>{pending ? "Saving…" : "Save"}</button>
    <p role="status">{state.message}</p>
  </form>;
}
