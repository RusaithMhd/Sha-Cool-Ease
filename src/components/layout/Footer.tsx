"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#18232B] text-white">
      <div className="container-editorial py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary & Contact */}
          <div className="space-y-4 lg:col-span-4">
            <Image
              src="/assets/logo/logo2-trimmed.png"
              alt={siteConfig.brandName}
              width={1427}
              height={451}
              className="h-auto w-[176px] object-contain"
            />
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.legalName} — Specialists in Remote Chillers, Cold Rooms and Precision
              Refrigeration Engineering across the United Kingdom.
            </p>
            <div className="space-y-2 pt-1 text-sm text-slate-300">
              <p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-2 text-white transition-colors hover:text-[#65c1db]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#65c1db]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.contact.telephoneHref}
                  className="inline-flex items-center gap-2 text-white transition-colors hover:text-[#65c1db]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#65c1db]" aria-hidden="true" />
                  <span>{siteConfig.contact.telephone}</span>
                </a>
              </p>
              <p className="text-xs text-slate-400">
                Corporate Entity: {siteConfig.legalName} (United Kingdom)
              </p>
            </div>
          </div>

          {/* Primary Solutions */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Primary Solutions
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/remote-chillers" className="hover:text-white">
                  Remote Chillers
                </Link>
              </li>
              <li>
                <Link href="/remote-chillers#cabinet-configurations" className="hover:text-white">
                  Remote Multidecks
                </Link>
              </li>
              <li>
                <Link href="/cold-rooms" className="hover:text-white">
                  Cold Rooms
                </Link>
              </li>
              <li>
                <Link href="/cold-rooms#walk-in-chillers" className="hover:text-white">
                  Walk-in Chillers
                </Link>
              </li>
              <li>
                <Link href="/cold-rooms#walk-in-freezers" className="hover:text-white">
                  Walk-in Freezers
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-white">
                  All Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Engineering Services */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Engineering Services
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/engineering" className="hover:text-white">
                  Precision Engineering
                </Link>
              </li>
              <li>
                <Link href="/services/commercial-refrigeration" className="hover:text-white">
                  Commercial Refrigeration
                </Link>
              </li>
              <li>
                <Link href="/services/industrial-refrigeration" className="hover:text-white">
                  Industrial Refrigeration
                </Link>
              </li>
              <li>
                <Link href="/services/installation" className="hover:text-white">
                  Installation &amp; Commissioning
                </Link>
              </li>
              <li>
                <Link href="/services/maintenance" className="hover:text-white">
                  Service &amp; Maintenance
                </Link>
              </li>
              <li>
                <Link href="/services/energy-efficiency" className="hover:text-white">
                  Energy Efficiency
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-3">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Company &amp; Governance
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-300">
                <li>
                  <Link href="/about" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/industries" className="hover:text-white">
                    Industries
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-white">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="hover:text-white">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/cookie-policy" className="hover:text-white">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex w-fit items-center gap-2 rounded-[6px] border border-white/20 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white hover:text-white"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Engineering Below Zero · United Kingdom</p>
        </div>
      </div>
    </footer>
  );
}
