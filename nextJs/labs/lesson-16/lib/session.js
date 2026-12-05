import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
function key() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET must contain at least 32 characters");
  return new TextEncoder().encode(secret);
}
export async function createSessionForVerifiedUser(userId) {
  const token = await new SignJWT({}).setProtectedHeader({ alg: "HS256" }).setSubject(userId)
    .setIssuer("study-library").setAudience("study-library").setIssuedAt().setExpirationTime("1h").sign(key());
  (await cookies()).set("study-session", token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 3600 });
}
export async function sessionUserId() {
  const token = (await cookies()).get("study-session")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"], issuer: "study-library", audience: "study-library" });
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch { return null; }
}
