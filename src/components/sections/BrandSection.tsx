import type { ReactNode } from "react";

interface BrandSectionProps {
  id: string;
  active: boolean;
  catalog: string;
  title: string;
  tagline: string;
  children: ReactNode;
}

/** Shared shell for every brand/compare section: tab panel + section header. */
export default function BrandSection({
  id,
  active,
  catalog,
  title,
  tagline,
  children,
}: BrandSectionProps) {
  return (
    <section
      className={`brand-section${active ? " active" : ""}`}
      id={`section-${id}`}
      role="tabpanel"
      aria-labelledby={`tab-${id}`}
    >
      <div className="section-container">
        <div className="section-header">
          <div className="catalog">{catalog}</div>
          <h2>{title}</h2>
          <p className="tagline">{tagline}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
