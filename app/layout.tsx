import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meal Budgeting Dashboard",
  description: "Track and analyze your meal spending with Notion integration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
