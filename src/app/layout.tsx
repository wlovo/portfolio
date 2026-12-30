import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { SiteHeader } from "@/components/site-header";
import { WebMcpTools } from "@/components/webmcp-tools";
import { themeScript } from "@/components/theme";
import { about, site } from "@/lib/content";

import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: site.metadata.title, template: `%s · ${site.name}` },
  description: site.metadata.description,
  keywords: site.metadata.keywords,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  jobTitle: site.role,
  worksFor: { "@type": "Organization", name: site.company },
  sameAs: about.social.map((link) => link.href),
};

const linkedIn = about.social.find((link) => link.label === "LinkedIn");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body className="mx-auto flex min-h-full max-w-3xl flex-col gap-10 px-6 py-8 font-sans">
        <SiteHeader
          name={site.name}
          resumeHref={site.resume?.href}
          contactHref={linkedIn?.href ?? about.social[0]?.href ?? "/about"}
          social={about.social}
        />
        <main className="flex-1">{children}</main>
        <footer className="space-y-4 text-sm text-muted-foreground">
          <WebMcpTools />
          <p>
            For agents:{" "}
            <a className="underline" href="/llms.txt">
              llms.txt
            </a>{" "}
            · <code>/api/mcp</code> (MCP, Streamable HTTP)
          </p>
        </footer>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
