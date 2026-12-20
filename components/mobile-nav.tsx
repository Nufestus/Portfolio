"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowIcon, UiIcon } from "./icons";
import { navigationItems } from "@/lib/navigation";

export function MobileNav({
  active,
  onNavigate,
}: {
  active: string;
  onNavigate: (section: string) => void;
}) {
  const pathname = usePathname();
  // Native anchors scroll again even when the URL already has this hash.
  const SectionLink = pathname === "/" ? "a" : Link;
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (
        ref.current?.open &&
        event.target instanceof Node &&
        !ref.current.contains(event.target)
      )
        ref.current.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  return (
    <details
      className="mobile-nav"
      ref={ref}
      onKeyDown={(event) => {
        if (event.key === "Escape" && ref.current?.open) {
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>
        Menu
        <span>
          <UiIcon name="plus" size={19} />
        </span>
      </summary>
      <nav
        aria-label="Mobile navigation"
        onClick={() => {
          if (ref.current) ref.current.open = false;
        }}
      >
        {navigationItems.map((item) => (
          <SectionLink
            key={item.id}
            href={`/#${item.id}`}
            aria-current={active === item.id ? "location" : undefined}
            onClick={() => onNavigate(item.id)}
          >
            <span className={`nav-icon nav-${item.id}`}>
              <UiIcon name={item.icon} size={18} />
            </span>
            <span>{item.label}</span>
            <ArrowIcon size={17} />
          </SectionLink>
        ))}
        <a href="/ahmed_resume.pdf" download>
          <span className="nav-icon nav-resume">
            <UiIcon name="resume" size={18} />
          </span>
          <span>Résumé</span>
          <ArrowIcon direction="down" size={17} />
        </a>
      </nav>
    </details>
  );
}
