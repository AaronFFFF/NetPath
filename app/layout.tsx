import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: {
      default: "NetPath — Master networks one challenge at a time",
      template: "%s | NetPath",
    },
    description:
      "A bilingual networking learning platform with guided lessons, problems, hands-on labs, mock exams, and challenges.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "NetPath — Master networks one challenge at a time",
      description:
        "Learn, lab, practice, and prepare for Cisco certification paths with guided bilingual challenges.",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "NetPath" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "NetPath — Master networks one challenge at a time",
      description:
        "Learn, lab, practice, and prepare with guided bilingual networking challenges.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-locale="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
