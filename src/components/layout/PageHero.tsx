import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  code?: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({ eyebrow, code, title, description, breadcrumbs }: PageHeroProps) {
  const label = eyebrow || code || "";
  return (
    <section className="border-b border-gunmetal bg-charcoal py-12 lg:py-16">
      <div className="container-editorial">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-steel">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-steel/70" aria-hidden="true" />}
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-brand-blue">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-ice">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {label && <p className="tech-label text-brand-blue">{label}</p>}
        <h1 className="display-page mt-3 max-w-4xl text-ice">{title}</h1>
        <p className="body-lg mt-4 max-w-3xl text-silver">{description}</p>
      </div>
    </section>
  );
}
