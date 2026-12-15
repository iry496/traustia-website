import type { Metadata } from "next";
import { siteCopy } from "../src/config/siteData";
import "../src/styles.css";

const { title, description } = siteCopy.en.metadata;

export const metadata: Metadata = {
  title,
  description,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: { title, description, type: "website" },
  twitter: { title, description, card: "summary_large_image" },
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
