import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  ...(siteConfig.siteUrl ? { metadataBase: new URL(siteConfig.siteUrl) } : {}),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    images: [
      {
        url: "/figures/aymane-portrait.jpg",
        alt: "Portrait of Aymane Chellak",
      },
    ],
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
  },
  twitter: {
    card: "summary",
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Data Science and Computer Science engineering student",
    description: siteConfig.description,
    email: siteConfig.contact.email,
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.linkedin,
      siteConfig.links.scholar,
      siteConfig.links.x,
      siteConfig.links.instagram,
      siteConfig.links.studio,
    ].filter(Boolean),
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <footer className="site-footer">
          <div className="site-footer__inner">
            <div className="site-footer__identity">
              <span className="site-footer__mark">AC</span>
              <span>
                {"\u00a9"} {new Date().getFullYear()} {siteConfig.name}
              </span>
            </div>
            <span className="site-footer__descriptor">
              Personal portfolio / AI research
            </span>
            <nav className="site-footer__nav" aria-label="Footer navigation">
              {siteConfig.navigation.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
