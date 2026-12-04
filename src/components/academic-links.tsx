import Link from "next/link";
import { siteConfig } from "@/config/site";

type AcademicLink = {
  label: string;
  href: string;
  external: boolean;
};

type AcademicLinksProps = {
  includeSocial?: boolean;
  includeEmail?: boolean;
};

export function AcademicLinks({
  includeSocial = false,
  includeEmail = false,
}: AcademicLinksProps) {
  const links = [
    { label: "CV", href: siteConfig.links.cv, external: false },
    { label: "GitHub", href: siteConfig.links.github, external: true },
    { label: "LinkedIn", href: siteConfig.links.linkedin, external: true },
    { label: "Google Scholar", href: siteConfig.links.scholar, external: true },
    ...(includeSocial
      ? [
          { label: "X", href: siteConfig.links.x, external: true },
          {
            label: "Instagram",
            href: siteConfig.links.instagram,
            external: true,
          },
        ]
      : []),
    ...(includeEmail
      ? [
          {
            label: siteConfig.contact.email,
            href: `mailto:${siteConfig.contact.email}`,
            external: false,
          },
        ]
      : []),
  ].filter((link) => Boolean(link.href)) as AcademicLink[];

  return (
    <div className="academic-links" aria-label="Academic links">
      {links.map((link) =>
        link.external ? (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="academic-links__item"
          >
            {link.label}
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <Link
            key={link.label}
            href={link.href}
            className="academic-links__item"
          >
            {link.label}
            <span aria-hidden="true">↗</span>
          </Link>
        ),
      )}
    </div>
  );
}
