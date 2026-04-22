import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tool Smith",
  description:
    "Flat developer tools workspace for JSON, JWT, API, and password workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full">
      <body className="min-h-full bg-black text-white">{children}</body>
    </html>
  );
}
