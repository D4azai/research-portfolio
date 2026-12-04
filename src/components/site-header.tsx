import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          href="/"
          className="wordmark"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="wordmark__index">AC</span>
          <span>{siteConfig.name}</span>
        </Link>
        <nav aria-label="Primary navigation" className="site-nav">
          {siteConfig.navigation.map((item) => (
            <Link key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
