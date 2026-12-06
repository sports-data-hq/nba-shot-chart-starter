import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Court Shot Chart Explorer",
  description: "Search a basketball player, pick a season, see where the shots came from.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
