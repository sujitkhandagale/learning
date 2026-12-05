"use server";
import { cookies } from "next/headers";
export async function chooseTheme(formData) {
  const theme = formData.get("theme");
  if (theme !== "light" && theme !== "dark") throw new Error("Invalid theme");
  const jar = await cookies();
  jar.set("study-theme", theme, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 86400 });
}
