import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORVIX | Everything You Need, One Place",
  description:
    "Discover everyday essentials, technology, fashion, home and more at ORVIX Bangladesh.",
  applicationName: "ORVIX",
  openGraph: {
    title: "ORVIX | Everything You Need, One Place",
    description: "Discover your everyday favourites at ORVIX Bangladesh.",
    type: "website",
    locale: "en_BD",
  },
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
