"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const closeAll = useCallback(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [closeAll]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-gunmetal bg-pure/95 backdrop-blur-sm"
    >
      {/* Top corporate utility bar */}
      <div className="hidden border-b border-gunmetal bg-charcoal lg:block">
        <div className="container-editorial flex h-9 items-center justify-between text-xs text-silver">
          <span>{siteConfig.contact.serviceCoverage}</span>
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.contact.telephoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-ice transition-colors hover:text-brand-blue"
            >
              <Phone className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
              <span>{siteConfig.contact.telephone}</span>
            </a>
            <a
              href={siteConfig.contact.emailHref}
              className="inline-flex items-center gap-1.5 font-medium text-ice transition-colors hover:text-brand-blue"
            >
              <Mail className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="container-editorial flex h-[74px] items-center justify-between gap-4">
        <Link
          href="/"
          onClick={closeAll}
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
          aria-label="SHA CoolEase LTD Home"
        >
          <Image
            src="/assets/logo/logo-light-trimmed.png"
            alt={siteConfig.brandName}
            width={989}
            height={776}
            priority
            className="h-12 w-auto object-contain sm:h-13"
          />
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navLinks.map((item) => {
            const active = isActive(item.href);
            const hasChildren = "children" in item && Array.isArray(item.children);

            if (hasChildren) {
              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      className={`group relative inline-flex items-center gap-1 px-2.5 py-2 text-[14px] font-semibold transition-colors duration-200 ${
                        active ? "text-brand-blue" : "text-ice hover:text-brand-blue"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-1 left-2.5 right-2.5 h-[1.5px] origin-left bg-brand-blue transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          active || isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} menu`}
                      aria-expanded={isOpen}
                      onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      className="inline-flex h-8 w-6 items-center justify-center rounded-[4px] text-silver hover:text-brand-blue"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="absolute left-0 top-full z-50 w-64 pt-1.5">
                      <div className="rounded-[6px] border border-gunmetal bg-pure p-1.5 shadow-lg">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={closeAll}
                            className="block rounded-[4px] px-3 py-2 text-[14px] text-silver transition-colors hover:bg-charcoal hover:text-brand-blue"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                className={`group relative px-3 py-2 text-[14px] font-semibold transition-colors duration-200 ${
                  active ? "text-brand-blue" : "text-ice hover:text-brand-blue"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1 left-3 right-3 h-[1.5px] origin-left bg-brand-blue transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link
            href="/request-a-quote"
            onClick={closeAll}
            className="hidden min-h-[44px] items-center justify-center rounded-[6px] bg-brand-blue px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-navy lg:inline-flex"
          >
            Request a Quote
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-gunmetal bg-pure text-ice transition-colors hover:bg-charcoal lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-75px)] overflow-y-auto border-t border-gunmetal bg-pure px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {siteConfig.navLinks.map((item) => {
              const hasChildren = "children" in item && Array.isArray(item.children);
              const isExpanded = mobileExpanded === item.label;

              if (hasChildren) {
                return (
                  <div key={item.href} className="border-b border-gunmetal/60 py-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={closeAll}
                        className="flex min-h-[44px] flex-1 items-center text-[15px] font-medium text-ice"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={`Expand ${item.label}`}
                        onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                        className="inline-flex h-11 w-11 items-center justify-center text-silver"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {isExpanded && (
                      <div className="mb-2 flex flex-col gap-1 pl-3">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={closeAll}
                            className="flex min-h-[40px] items-center text-[14px] text-silver hover:text-brand-blue"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeAll}
                  className="flex min-h-[44px] items-center border-b border-gunmetal/60 text-[15px] font-medium text-ice"
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 space-y-2.5">
            <Link
              href="/request-a-quote"
              onClick={closeAll}
              className="flex min-h-[48px] w-full items-center justify-center rounded-[6px] bg-brand-blue px-5 text-[15px] font-semibold text-white"
            >
              Request a Quote
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={siteConfig.contact.telephoneHref}
                onClick={closeAll}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] border border-gunmetal bg-charcoal px-3 text-[14px] font-medium text-ice"
              >
                <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                <span>Call us</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                onClick={closeAll}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] border border-gunmetal bg-charcoal px-3 text-[14px] font-medium text-ice"
              >
                <Mail className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
