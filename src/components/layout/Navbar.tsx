"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn, scrollToSection } from "@/lib/utils";

const sectionIds = siteConfig.navItems.map((item) => item.href.replace("#", ""));

/** Same menu on every page */
export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const isHome = usePathname() === "/";

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const current = sectionIds.findLast((id) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= 120;
      });
      if (current) setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    // Other pages have no sections to scroll to, so let the link work normally
    if (!isHome) return;
    e.preventDefault();
    scrollToSection(id);
  };

  const linkClass = (active: boolean) =>
    cn(
      "inline-flex min-h-11 items-center gap-1 whitespace-nowrap font-semibold underline-offset-[0.4em] decoration-2 transition-colors",
      active ? "text-paper underline" : "text-paper-muted hover:text-paper",
    );

  return (
    <header className="sticky top-0 z-50 bg-ground">
      <a
        href="#main"
        className="sr-only bg-paper font-bold text-ground focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-10 focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-4 text-base max-[480px]:gap-2 max-[480px]:text-[0.9375rem] max-[359px]:text-[0.75rem]">
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "home")}
          className="inline-flex min-h-11 items-center whitespace-nowrap font-bold"
        >
          {siteConfig.name}
        </Link>

        <ul className="flex items-center gap-4 max-[480px]:gap-3 max-[359px]:gap-2 sm:gap-8">
          {siteConfig.navItems.map((item, index) => {
            const id = sectionIds[index];
            const href = !isHome && id === "projects" ? "/projects" : `/${item.href}`;

            return (
              // The name already links home, so phones have room for LinkedIn
              <li key={id} className={cn(id === "home" && "hidden sm:block")}>
                <Link
                  href={id === "home" ? "/" : href}
                  onClick={(e) => handleNavClick(e, id)}
                  className={linkClass(isHome ? activeSection === id : id === "projects")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass(false)}
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4 max-[480px]:hidden" aria-hidden />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
