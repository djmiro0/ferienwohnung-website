import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { DocumentLanguage } from "@/components/DocumentLanguage";
import { rootMetadata } from "@/lib/metadata";
import "@fontsource-variable/newsreader/standard.css";
import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata: Metadata = rootMetadata;

const languageScript = `document.documentElement.lang=location.pathname==="/sr"||location.pathname.startsWith("/sr/")?"sr-Latn":location.pathname==="/en"||location.pathname.startsWith("/en/")?"en":"de"`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <DocumentLanguage />
        {children}
        {process.env.VERCEL === "1" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
        <Script id="document-language" strategy="beforeInteractive">
          {languageScript}
        </Script>
      </body>
    </html>
  );
}
