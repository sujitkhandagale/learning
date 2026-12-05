"use server";
import { redirect } from "next/navigation";
export async function preview(formData) {
  const title = formData.get("title");
  if (typeof title !== "string" || !title.trim() || title.trim().length > 100) {
    throw new Error("Use 1–100 title characters");
  }
  redirect(`/preview?title=${encodeURIComponent(title.trim())}`);
}
