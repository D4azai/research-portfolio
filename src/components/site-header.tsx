"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const pathname = usePathname();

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
          {siteConfig.navigation.map((item) => {
            const isCurrent =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className="site-nav__link"
                aria-current={isCurrent ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
