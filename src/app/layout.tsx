import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-context";
import { LanguageProvider } from "@/lib/language-context";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import SkipLink from "@/components/SkipLink";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl = "https://adham-reda77.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Adham Reda | Data Analyst Portfolio",
  description:
    "Data Analyst portfolio showcasing Python, SQL, Power BI, Excel, DAX, data cleaning, exploratory analysis, KPI reporting, and interactive dashboards.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Adham Reda | Data Analyst Portfolio",
    description:
      "Data Analyst portfolio showcasing Python, SQL, Power BI, Excel, DAX, data cleaning, exploratory analysis, KPI reporting, and interactive dashboards.",
    url: siteUrl,
    siteName: "Adham Reda — Data Analyst",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Adham Reda | Data Analyst Portfolio",
    description:
      "Data Analyst portfolio showcasing Python, SQL, Power BI, Excel, DAX, data cleaning, exploratory analysis, KPI reporting, and interactive dashboards."
  },
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before the first paint: the page opens in the theme it will keep. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');var d=t==='light'?'light':'dark';var r=document.documentElement;r.classList.toggle('dark',d==='dark');r.style.colorScheme=d;}catch(e){var r=document.documentElement;r.classList.add('dark');r.style.colorScheme='dark';}})();"
          }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <ScrollProgress />
            <SkipLink />
            {children}
            <BackToTop />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
