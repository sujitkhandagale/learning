export default function sitemap() {
  const origin = process.env.SITE_ORIGIN;
  if (!origin) throw new Error("Set SITE_ORIGIN to your canonical HTTPS origin");
  return [{ url: new URL("/lessons/routing", origin).href, changeFrequency: "weekly", priority: 0.8 }];
}
