import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Typing Mirror",
  description: "Type freely and see your words appear instantly as you go."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ur">
      <body>{children}</body>
    </html>
  );
}
