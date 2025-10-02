export const metadata = {
  title: "Scandinavian Vintage",
  description: "Håndplukkede møbler og objekter fra 1940–1980",
};

import "./../styles/globals.css";
import type { Metadata } from "next";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
