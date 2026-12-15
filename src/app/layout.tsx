import localFont from "next/font/local";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/portfolio";

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--manrope",
});
const instrument = localFont({
  src: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  style: "italic",
  variable: "--instrument",
});
const description =
  "Backend & Web3 developer building production-grade automation tools, smart-contract dApps, and secure backends. Solidity, Motoko, Python, React.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fawazoyebode.tech"),
  title: `${profile.name} - Backend & Web3 Developer`,
  description,
  keywords: [
    "Fawaz Oyebode",
    "Backend Developer",
    "Web3 Developer",
    "Solidity",
    "Motoko",
    "Smart Contracts",
    "Software Engineer",
    "Python",
  ],
  alternates: { canonical: "/" },
  authors: [{ name: profile.fullName }],
  openGraph: {
    title: `${profile.name} - Backend & Web3 Developer`,
    description,
    type: "website",
    url: "https://fawazoyebode.tech",
    siteName: `${profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} - Backend & Web3 Developer`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0612",
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  url: "https://fawazoyebode.tech",
  jobTitle: "Backend & Web3 Developer",
  sameAs: [
    profile.socials.github,
    profile.socials.linkedin,
    profile.socials.twitter,
  ],
};

/**
 * Runs before first paint: on a first visit (per browser session) hide the
 * page layers so the splash and build tour can reveal them. If the tour
 * script never starts, everything is shown again after a few seconds.
 */
const tourBoot = `try{if(!sessionStorage.getItem("toured")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.classList.add("tour-pending");setTimeout(function(){if(!window.__tourStarted)d.classList.remove("tour-pending")},8000)}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: tourBoot }} />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-violet focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
