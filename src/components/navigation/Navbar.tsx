"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SERVICES } from "@/content/site-data";
import { MobileLiquidGlassNav } from "@/components/navigation/MobileLiquidGlassNav";

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const lastY = useRef(0);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  const activeService = SERVICES[activeServiceIdx] ?? SERVICES[0];

  const closeAllMenus = useCallback(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      if (y > 140 && y > lastY.current && !megaOpen && !mobileOpen) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [megaOpen, mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAllMenus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeAllMenus]);

  useEffect(() => {
    if (!megaOpen) return;
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-mega-trigger]")) return;
      if (megaMenuRef.current && !megaMenuRef.current.contains(target)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [megaOpen]);

  const isScrolledOrOpen = scrolled || megaOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div
          className={`border-b transition-colors duration-300 ${
            isScrolledOrOpen
              ? "border-gunmetal bg-pure/92 backdrop-blur-md"
              : "border-transparent bg-transparent"
          }`}
        >
          <nav
            aria-label="Primary navigation"
            className="container-editorial flex h-20 items-center justify-between"
          >
            <Link
              href="/"
              onClick={closeAllMenus}
              className="group flex items-center focus-visible:outline-brand-cyan"
              aria-label="SHA CoolEase LTD Home"
            >
              <Image
                src="/assets/logo/logo2-trimmed.png"
                alt={siteConfig.brandName}
                width={1427}
                height={451}
                priority
                className="h-auto w-[138px] object-contain transition-opacity duration-200 group-hover:opacity-90 sm:w-[164px] lg:w-[178px]"
              />
            </Link>

            {/* Desktop navigation */}
            <div className="hidden items-center gap-8 lg:flex">
              {siteConfig.navLinks.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);

                if ("hasMegaMenu" in item && item.hasMegaMenu) {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setMegaOpen(true)}
                    >
                      <button
                        type="button"
                        data-mega-trigger
                        aria-expanded={megaOpen}
                        onClick={() => setMegaOpen((prev) => !prev)}
                        className={`group relative inline-flex items-center gap-1.5 py-2 text-[14px] font-normal tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan ${
                          isActive ? "text-ice" : "text-silver hover:text-brand-cyan"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            megaOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`absolute bottom-0 left-0 h-[1px] bg-brand-cyan transition-all duration-300 ${
                            isActive ? "w-full" : "w-0 group-hover:w-full"
                          }`}
                        />
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAllMenus}
                    className={`group relative py-2 text-[14px] font-normal tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan ${
                      isActive ? "text-ice" : "text-silver hover:text-brand-cyan"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-[1px] bg-brand-cyan transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Restrained CTA + Mobile Trigger */}
            <div className="flex items-center gap-4">
              <div className="hidden lg:block">
                <Link
                  href="/request-a-quote"
                  onClick={closeAllMenus}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-border-strong px-4 py-2 text-[14px] font-medium tracking-[-0.01em] text-ice transition-colors duration-200 hover:border-brand-cyan hover:bg-brand-blue hover:text-brand-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                >
                  <span>Request a quote</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <MobileLiquidGlassNav
                open={mobileOpen}
                onToggle={() => setMobileOpen((prev) => !prev)}
                onClose={closeAllMenus}
              />
            </div>
          </nav>
        </div>

        {/* Desktop Services Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              ref={megaMenuRef}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="hidden border-b border-gunmetal bg-pure/95 backdrop-blur-xl lg:block"
            >
              <div className="container-editorial mx-auto grid grid-cols-12 gap-10 py-10">
                <div className="col-span-5 grid grid-cols-1 divide-y divide-gunmetal border-y border-gunmetal">
                  {SERVICES.map((service, idx) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      onFocus={() => setActiveServiceIdx(idx)}
                      onClick={closeAllMenus}
                      className="group flex items-center justify-between py-3.5 transition-colors"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-steel">{service.number}</span>
                        <span
                          className={`text-base font-medium transition-colors ${
                            idx === activeServiceIdx
                              ? "text-ice"
                              : "text-silver group-hover:text-brand-cyan"
                          }`}
                        >
                          {service.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-steel transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-cyan"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>

                <div className="col-span-7 grid grid-cols-12 gap-6 items-center">
                  <div className="col-span-7 relative aspect-[16/10] w-full overflow-hidden border border-gunmetal bg-charcoal">
                    <Image
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      fill
                      sizes="35vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="col-span-5 space-y-4">
                    <span className="tech-label text-steel">
                      Discipline {activeService.number}
                    </span>
                    <h3 className="font-display text-2xl font-medium tracking-tight text-ice">
                      {activeService.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-silver">
                      {activeService.summary}
                    </p>
                    <Link
                      href="/services"
                      onClick={closeAllMenus}
                      className="inline-flex items-center gap-2 text-sm font-medium text-ice underline underline-offset-4 hover:text-silver"
                    >
                      <span>All engineering services</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
