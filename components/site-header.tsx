"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MobileNav } from "./mobile-nav";
import { UiIcon } from "./icons";
import { navigationItems } from "@/lib/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  // Native anchors scroll again even when the URL already has this hash.
  const SectionLink = pathname === "/" ? "a" : Link;
  const [section, setSection] = useState("");
  const active = pathname === "/" ? section : "work";

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = navigationItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);
    const update = () => {
      // The last section can be too short to reach the activation line.
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1;
      const current = atBottom
        ? sections.at(-1)
        : sections.findLast(
            (element) =>
              element.getBoundingClientRect().top <= window.innerHeight * 0.45,
          );
      setSection(window.scrollY <= 0 ? "" : (current?.id ?? ""));
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <header className="header-shell">
      <div className="site-header page-width">
        <SectionLink
          href="/#top"
          className="name-link"
          aria-label="Ahmed Ammisse, home"
        >
          Ahmed Ammisse<span className="name-period">.</span>
        </SectionLink>
        <nav className="desktop-nav plastic-nav" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <SectionLink
              key={item.id}
              href={`/#${item.id}`}
              className={`nav-item nav-${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => setSection(item.id)}
            >
              <span className="nav-icon">
                <UiIcon name={item.icon} size={17} />
              </span>
              <span className="nav-label">{item.label}</span>
            </SectionLink>
          ))}
          <a className="nav-item nav-resume" href="/ahmed_resume.pdf" download>
            <span className="nav-icon">
              <UiIcon name="resume" size={17} />
            </span>
            <span className="nav-label">Résumé</span>
          </a>
        </nav>
        <MobileNav active={active} onNavigate={setSection} />
      </div>
    </header>
  );
}
