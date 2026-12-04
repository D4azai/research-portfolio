import Link from "next/link";
import { siteConfig } from "@/config/site";

type ProfileMark = "github" | "linkedin" | "scholar" | "x";

type ProfileLink = {
  label: string;
  href: string;
  mark: ProfileMark;
};

const profileLinks: ProfileLink[] = (
  [
    { label: "GitHub", href: siteConfig.links.github, mark: "github" },
    { label: "LinkedIn", href: siteConfig.links.linkedin, mark: "linkedin" },
    {
      label: "Google Scholar",
      href: siteConfig.links.scholar,
      mark: "scholar",
    },
    { label: "X", href: siteConfig.links.x, mark: "x" },
  ] satisfies ProfileLink[]
).filter((link) => Boolean(link.href));

function ProfileMark({ mark }: { mark: ProfileMark }) {
  if (mark === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 .6a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.2-3.3c-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.6 11.6 0 0 1 6.2 0c2.4-1.6 3.4-1.3 3.4-1.3.6 1.7.2 3 .1 3.3a4.7 4.7 0 0 1 1.2 3.3c0 4.6-2.8 5.7-5.5 6 .4.3.8 1 .8 2v2.9c0 .3.2.7.8.6A12 12 0 0 0 12 .6Z" />
      </svg>
    );
  }

  if (mark === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M5.2 3.5a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0ZM1.1 8h4.2v13H1.1V8Zm6.8 0h4v1.8h.1c.6-1.1 2-2.3 4.1-2.3 4.4 0 5.2 2.9 5.2 6.7V21h-4.2v-6.1c0-1.5 0-3.5-2.2-3.5s-2.5 1.7-2.5 3.4V21H7.9V8Z" />
      </svg>
    );
  }

  if (mark === "x") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.3L6.5 22H3.4l7.2-8.2L2.8 2h6.4l4.4 5.8L18.9 2Zm-1.1 17.8h1.7L8.3 4.1H6.5l11.3 15.7Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="m3 9 9-5 9 5-9 5-9-5Zm3 2.2V15c0 1.5 2.7 3 6 3s6-1.5 6-3v-3.8l-6 3.3-6-3.3Z" />
      <path d="M20 10v6h-1v-6h1Z" />
    </svg>
  );
}

export function AcademicLinks() {
  return (
    <nav className="profile-links" aria-label="Academic and social profiles">
      <div className="profile-links__social">
        {profileLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="profile-links__icon"
            aria-label={link.label}
            title={link.label}
          >
            <ProfileMark mark={link.mark} />
          </a>
        ))}
      </div>
      <span className="profile-links__rule" aria-hidden="true" />
      <Link href={siteConfig.links.cv} className="profile-links__cv">
        CV <span aria-hidden="true">↗</span>
      </Link>
    </nav>
  );
}
