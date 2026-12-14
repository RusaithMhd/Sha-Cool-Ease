import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/content/site-data";

export function ProjectsSection() {
  return (
    <section
      aria-label="Illustrative Project Briefs"
      className="border-t border-gunmetal bg-charcoal section-space"
    >
      <div className="container-editorial space-y-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
              Typical Applications · Illustrative Templates
            </p>
            <h2 className="display-section text-ice">Refrigeration in Practice</h2>
            <p className="body max-w-2xl text-silver">
              Illustrative engineering briefs demonstrating typical remote chiller, cold storage and
              industrial refrigeration scopes. Verified UK client project photography will replace
              template examples prior to commercial launch.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-navy"
          >
            <span>View All Project Briefs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col overflow-hidden rounded-[8px] border border-gunmetal bg-pure"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-carbon">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-[4px] bg-pure/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ice shadow-sm">
                  Illustrative Brief
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    {project.sector}
                  </p>
                  <h3 className="text-lg font-semibold text-ice">{project.title}</h3>
                  <p className="text-sm leading-relaxed text-silver">{project.overview}</p>
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-navy"
                >
                  <span>View Project Brief</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
