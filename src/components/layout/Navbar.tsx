"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn, scrollToSection } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const isHome = usePathname() === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = siteConfig.navItems.map((item) =>
        item.href.replace("#", ""),
      );

      for (const id of [...sections].reverse()) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    // Other pages have no sections to scroll to, so let the link go to the home page
    if (!isHome) return;
    e.preventDefault();
    scrollToSection(href.replace("#", ""));
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-colors duration-300",
        scrolled
          ? "border-b border-border-subtle bg-background/95 backdrop-blur-md"
          : "border-b border-transparent bg-background/85 backdrop-blur-sm",
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 lg:px-8">
        <Link
          href="/#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="whitespace-nowrap text-sm font-semibold tracking-tight text-text-primary max-[359px]:text-[13px]"
        >
          Colby Cadden
          <span className="hidden sm:inline"> - Portfolio</span>
        </Link>

        <ul className="flex items-center gap-4 max-[359px]:gap-2.5 sm:gap-8">
          {siteConfig.navItems.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = isHome
              ? activeSection === sectionId
              : sectionId === "projects";

            return (
              // The name already links home, so phones have room for LinkedIn
              <li
                key={item.href}
                className={cn(sectionId === "home" && "hidden sm:block")}
              >
                <Link
                  href={`/${item.href}`}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "whitespace-nowrap text-[13px] font-medium transition-colors duration-200 max-[359px]:text-[12px]",
                    isActive ? "text-text-primary" : "text-text-muted hover:text-text-primary",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li className="hidden sm:block">
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-medium text-text-muted transition-colors duration-200 hover:text-text-primary"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </li>
          <li>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-medium text-text-muted transition-colors duration-200 hover:text-text-primary max-[359px]:text-[12px]"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 max-[359px]:hidden" aria-hidden />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
