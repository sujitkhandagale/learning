import { cacheLife, cacheTag } from "next/cache";
export async function snapshot() {
  "use cache";
  cacheLife("minutes");
  cacheTag("study-snapshot");
  return { generatedAt: new Date().toISOString() };
}
