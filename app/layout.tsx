import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { CONTACT } from "@/lib/content";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tohid Rostami — Frontend Developer",
  description:
    "Tohid Rostami — Frontend Developer building modern web apps with React, Next.js, Vue and Nuxt, with backend experience in Python & Django.",
  keywords: [
    "Tohid Rostami",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Vue.js Developer",
    "Django Developer",
    "Iran Frontend Developer",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tohid Rostami",
  jobTitle: "Frontend Developer",
  url: SITE_URL,
  email: `mailto:${CONTACT.email}`,
  sameAs: [CONTACT.githubUrl],
  knowsAbout: [
    "React",
    "Next.js",
    "Vue.js",
    "Nuxt.js",
    "Python",
    "Django",
    "TypeScript",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-ink text-sand font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
