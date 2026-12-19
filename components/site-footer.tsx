import { ArrowIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="site-footer page-width">
      <p>© 2026 Ahmed Ammisse</p>
      <p>
        Thoughtfully built in Morocco
        <span className="footer-dot" aria-hidden="true" />
      </p>
      <a href="#top">
        Back to top
        <ArrowIcon direction="up-right" />
      </a>
    </footer>
  );
}
