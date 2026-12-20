import type { ReactNode } from "react";

export function SectionHeading({
  title,
  id,
  children,
}: {
  title: string;
  id: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-title">
        <h2 id={id}>
          {title}
          <span className="accent-period">.</span>
        </h2>
      </div>
      {children && <div className="section-note">{children}</div>}
    </div>
  );
}
