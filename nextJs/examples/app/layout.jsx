import "./globals.css";
export const metadata = { title: "Study library", description: "A small Next.js learning project" };
export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
