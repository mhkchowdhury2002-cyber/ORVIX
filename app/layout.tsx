import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORVIX | Everything You Need, One Place",
  description: "Shop everyday essentials across Bangladesh with ORVIX.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}