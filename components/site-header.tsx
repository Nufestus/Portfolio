import Link from "next/link";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="site-header page-width">
      <Link href="/" className="name-link" aria-label="Ahmed Ammisse, home">
        Ahmed Ammisse<span className="name-period">.</span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
        <a href="/ahmed_resume.pdf" download>
          Résumé <span aria-hidden="true">↗</span>
        </a>
      </nav>
      <MobileNav />
    </header>
  );
}
