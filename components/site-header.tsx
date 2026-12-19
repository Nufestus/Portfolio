import Link from "next/link";
import { MobileNav } from "./mobile-nav";
import { ArrowIcon, UiIcon } from "./icons";

export function SiteHeader() {
  return (
    <header className="header-shell">
      <div className="site-header page-width">
        <Link href="/" className="name-link" aria-label="Ahmed Ammisse, home">
          <span className="identity-symbol" aria-hidden="true">
            <UiIcon name="code" size={28} />
          </span>
          Ahmed Ammisse<span className="name-period">.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/#work">
            Work<span>01</span>
          </Link>
          <Link href="/#about">
            About<span>02</span>
          </Link>
          <Link href="/#contact">
            Contact<span>03</span>
          </Link>
        </nav>
        <a className="header-resume" href="/ahmed_resume.pdf" download>
          Résumé
          <ArrowIcon />
        </a>
        <MobileNav />
      </div>
      <div className="reading-progress" aria-hidden="true" />
    </header>
  );
}
