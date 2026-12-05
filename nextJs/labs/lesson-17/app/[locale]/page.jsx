import { notFound } from "next/navigation";
const messages = new Map([
  ["en-IN", { heading: "Study library" }],
  ["hi-IN", { heading: "अध्ययन पुस्तकालय" }]
]);
export default async function LocalizedPage({ params }) {
  const { locale } = await params;
  const dictionary = messages.get(locale);
  if (!dictionary) notFound();
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(new Date("2026-01-01T00:00:00Z"));
  return <main lang={locale}><h1>{dictionary.heading}</h1><p>{date}</p></main>;
}
