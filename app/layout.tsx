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
      default: "NetPath — Learn networking one challenge at a time",
      template: "%s | NetPath",
    },
    description:
      "Beginner-friendly networking lessons, classified problems, hands-on labs, and blueprint-weighted CCNA mock exams.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "NetPath — Learn networking one challenge at a time",
      description:
        "Learn networking from first principles, practise with classified problems, and verify your skills in hands-on labs.",
      images: [{ url: "/og-1200.jpg", width: 1200, height: 630, alt: "NetPath" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "NetPath — Learn networking one challenge at a time",
      description:
        "Beginner-friendly networking lessons, problems, labs, and CCNA mock exams.",
      images: ["/og-1200.jpg"],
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
