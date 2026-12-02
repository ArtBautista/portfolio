import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  title,
  description: profile.tagline,
  keywords: ["QA Automation", "Test Automation", "Selenium", "Python", "Java", "n8n", "RAG", "AI Automation"],
  authors: [{ name: profile.name, url: profile.links.github }],
  openGraph: { title, description: profile.tagline, type: "website" },
  twitter: { card: "summary", title, description: profile.tagline },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
