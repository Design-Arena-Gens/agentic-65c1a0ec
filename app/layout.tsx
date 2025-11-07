import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Emergent Next — AI Native App Builder",
  description:
    "The next evolution of no-code full stack creation. Orchestrate agentic software with deep planning, live collaboration, and glassmorphic serenity.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className={font.className}>{children}</body>
    </html>
  );
}
