"use client";

import { useRef } from "react";
import Link from "next/link";

export function MobileNav() {
  const ref = useRef<HTMLDetailsElement>(null);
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
        Menu <span aria-hidden="true">+</span>
      </summary>
      <nav
        aria-label="Mobile navigation"
        onClick={() => {
          if (ref.current) ref.current.open = false;
        }}
      >
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
        <a href="/ahmed_resume.pdf" download>
          Résumé <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </details>
  );
}
