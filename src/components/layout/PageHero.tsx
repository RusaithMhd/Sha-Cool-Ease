import Link from "next/link";

interface PageHeroProps {
  code: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
}

export function PageHero({ code, title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="border-b border-gunmetal bg-pure pt-32 pb-16 lg:pt-44 lg:pb-24">
      <div className="container-editorial space-y-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-steel"
        >
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-brand-cyan">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-silver">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="space-y-5">
          <p className="tech-label text-steel">{code}</p>
          <h1 className="display-page max-w-4xl text-ice">{title}</h1>
          <p className="body-lg max-w-[58ch] text-silver">{description}</p>
        </div>
      </div>
    </section>
  );
}
