"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SERVICES } from "@/content/site-data";
import { ParticleWordmark } from "@/components/layout/ParticleWordmark";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-gunmetal bg-pure text-ice">
      <div className="container-editorial pt-16 pb-10 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 border-b border-gunmetal pb-16 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center">
              <Image
                src="/assets/logo/logo2-trimmed.png"
                alt={siteConfig.brandName}
                width={1427}
                height={451}
                className="h-auto w-[176px] object-contain"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-silver/80">
              {siteConfig.contact.serviceCoverage}. Precision commercial and industrial
              refrigeration engineering designed around reliability and operational efficiency.
            </p>
            <div className="space-y-2 pt-2 text-xs text-steel">
              <p>Corporate Entity: {siteConfig.legalName} (UK)</p>
              <p>Office: {siteConfig.contact.address}</p>
              <p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-2 text-silver transition-colors hover:text-brand-cyan"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-steel" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.contact.telephoneHref}
                  className="inline-flex items-center gap-2 text-silver transition-colors hover:text-brand-cyan"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-steel" aria-hidden="true" />
                  <span>{siteConfig.contact.telephone}</span>
                </a>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-4">
            <p className="tech-label text-steel">NAVIGATION</p>
            <ul className="space-y-2.5 text-sm text-silver">
              {[
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Industries", href: "/industries" },
                { label: "Projects", href: "/projects" },
                { label: "Insights", href: "/insights" },
                { label: "Careers", href: "/careers" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-brand-cyan">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-4 space-y-4">
            <p className="tech-label text-steel">ENGINEERING SERVICES</p>
            <ul className="grid grid-cols-1 gap-2.5 text-sm text-silver sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition-colors hover:text-brand-cyan">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Top Control */}
          <div className="flex flex-col justify-between gap-8 md:col-span-2">
            <div className="space-y-4">
              <p className="tech-label text-steel">GOVERNANCE</p>
              <ul className="space-y-2.5 text-sm text-silver">
                <li>
                  <Link href="/privacy-policy" className="transition-colors hover:text-brand-cyan">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/cookie-policy" className="transition-colors hover:text-brand-cyan">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="transition-colors hover:text-brand-cyan">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex w-fit items-center gap-2 border border-gunmetal px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-silver transition-colors hover:border-silver hover:text-brand-cyan"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Oversized Editorial Particle Wordmark */}
        <ParticleWordmark />

        <div className="flex flex-col items-start justify-between gap-4 border-t border-gunmetal pt-6 text-xs text-steel sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p className="tech-label">ENGINEERING BELOW ZERO · UNITED KINGDOM</p>
        </div>
      </div>
    </footer>
  );
}
