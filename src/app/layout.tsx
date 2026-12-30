import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WebMcpTools } from "@/components/webmcp-tools";
import { themeScript } from "@/components/theme";
import { siteNav } from "@/components/site-nav";
import { about, archive, experience, projects, site } from "@/lib/content";

import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  // Relative URLs below and in each page's metadata resolve against the production origin.
  metadataBase: new URL(site.url),
  title: { default: site.metadata.title, template: `%s · ${site.name}` },
  description: site.metadata.description,
  keywords: site.metadata.keywords,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.metadata.title,
    description: site.metadata.description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  url: site.url,
  jobTitle: site.role,
  worksFor: { "@type": "Organization", name: site.company },
  sameAs: about.social.map((link) => link.href),
};

const search = {
  pages: siteNav.map((item) => ({ label: item.label === "Work" ? "Home" : item.label, href: item.href })),
  projects: projects
    .filter((project) => project.category)
    .map((project) => ({
      label: project.name,
      href: project.caseStudy ? `/projects/${project.slug}` : `/projects#${project.slug}`,
      keywords: project.tags,
    })),
  experience: experience.map((job) => ({
    label: `${job.title}, ${job.company}`,
    href: "/resume",
    keywords: job.tags,
  })),
  earlier: archive.map((item) => ({ label: item.name, href: item.href, keywords: item.tags })),
};

const contactHref = about.social.find((link) => link.label === "LinkedIn")?.href ?? "/about";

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
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader name={site.name} contactHref={contactHref} social={about.social} search={search} />
        <main className="mx-auto w-full max-w-[1168px] flex-1 px-6 py-10 print:max-w-none print:p-0">{children}</main>
        <div className="mx-auto w-full max-w-3xl px-6 pb-10 text-sm text-muted-foreground print:hidden">
          <WebMcpTools />
        </div>
        <div className="mx-auto w-full max-w-[1168px] px-6 pb-10 print:hidden">
          <SiteFooter name={site.name} contact={site.contact} contactHref={contactHref} social={about.social} />
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
