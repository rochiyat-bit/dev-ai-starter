import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KodeLok - Tutorial Programming Bahasa Indonesia",
  description:
    "Tutorial programming Bahasa Indonesia untuk developer modern. Belajar Flutter, Node.js, Healthcare Tech, Islamic Tech Apps, AI & Automation, dan Full Stack Development.",
  keywords: [
    "tutorial programming",
    "belajar coding",
    "flutter indonesia",
    "nodejs tutorial",
    "react tutorial",
    "bahasa indonesia",
  ],
  authors: [{ name: "Rochiyat" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://kodelok.id",
    title: "KodeLok - Tutorial Programming Bahasa Indonesia",
    description:
      "Tutorial programming Bahasa Indonesia untuk developer modern. Belajar Flutter, Node.js, Healthcare Tech, Islamic Tech Apps, AI & Automation, dan Full Stack Development.",
    siteName: "KodeLok",
  },
  twitter: {
    card: "summary_large_image",
    title: "KodeLok - Tutorial Programming Bahasa Indonesia",
    description:
      "Tutorial programming Bahasa Indonesia untuk developer modern. Belajar Flutter, Node.js, Healthcare Tech, Islamic Tech Apps, AI & Automation, dan Full Stack Development.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
