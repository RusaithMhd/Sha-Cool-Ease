"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SERVICES } from "@/content/site-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./MobileLiquidGlassNav.module.css";

interface MobileLiquidGlassNavProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const PRIMARY_ITEMS_BEFORE = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
] as const;

const PRIMARY_ITEMS_AFTER = [
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export function MobileLiquidGlassNav({
  open,
  onToggle,
  onClose,
}: MobileLiquidGlassNavProps) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [servicesOpen, setServicesOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const isServicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  const handleClose = () => {
    setServicesOpen(false);
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (rootRef.current && target && !rootRef.current.contains(target)) {
        setServicesOpen(false);
        onClose();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        onClose();
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div ref={rootRef} className="relative lg:hidden">
      {/* Morphing Hamburger / Close Trigger */}
      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-liquid-glass-menu"
        onClick={() => {
          if (open) {
            handleClose();
          } else {
            onToggle();
          }
        }}
        className="relative inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-gunmetal/90 bg-charcoal/85 text-ice backdrop-blur-md transition-[border-color,background-color,transform] duration-200 active:scale-95 hover:border-silver/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
      >
        <span aria-hidden="true" className="relative h-4 w-4">
          <span
            className={`absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              open ? "top-[7px] rotate-45" : "top-[3px] rotate-0"
            }`}
          />
          <span
            className={`absolute left-0 top-[7px] h-[1.5px] w-4 rounded-full bg-current transition-opacity duration-200 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              open ? "top-[7px] -rotate-45" : "top-[11px] rotate-0"
            }`}
          />
        </span>
      </button>

      {/* Anchored Floating Liquid Glass Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-liquid-glass-menu"
            aria-label="Mobile navigation"
            initial={
              reduced
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.78, y: -8, borderRadius: "12px" }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    borderRadius: "20px",
                    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.84,
                    y: -6,
                    borderRadius: "14px",
                    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
                  }
            }
            style={{ transformOrigin: "top right" }}
            className={`${styles.glassPanel} absolute right-0 top-[calc(100%+10px)] z-[80] w-[min(236px,calc(100vw-28px))] max-h-[calc(100dvh-5.5rem-env(safe-area-inset-bottom))] overflow-y-auto p-2.5`}
          >
            <div className="flex flex-col gap-0.5">
              {PRIMARY_ITEMS_BEFORE.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleClose}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex min-h-[44px] items-center justify-between rounded-[12px] px-3 text-[14px] font-medium tracking-[-0.01em] transition-[color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
                      active ? "text-ice" : "text-silver/90 hover:text-ice"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={reduced ? undefined : "mobile-liquid-active"}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className={`${styles.activeHighlight} pointer-events-none absolute inset-0 rounded-[12px]`}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="relative z-10 h-1.5 w-1.5 rounded-full bg-brand-cyan"
                      />
                    )}
                  </Link>
                );
              })}

              {/* Compact Services Accordion */}
              <div>
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="mobile-liquid-services-submenu"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className={`relative flex min-h-[44px] w-full items-center justify-between rounded-[12px] px-3 text-[14px] font-medium tracking-[-0.01em] transition-[color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
                    isServicesActive ? "text-ice" : "text-silver/90 hover:text-ice"
                  }`}
                >
                  {isServicesActive && !servicesOpen && (
                    <motion.span
                      layoutId={reduced ? undefined : "mobile-liquid-active"}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className={`${styles.activeHighlight} pointer-events-none absolute inset-0 rounded-[12px]`}
                    />
                  )}
                  <span className="relative z-10">Services</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`relative z-10 h-4 w-4 text-silver/80 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      servicesOpen ? "rotate-180 text-brand-cyan" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {servicesOpen && (
                    <motion.div
                      id="mobile-liquid-services-submenu"
                      initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={
                        reduced
                          ? { opacity: 1 }
                          : {
                              height: "auto",
                              opacity: 1,
                              transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] },
                            }
                      }
                      exit={
                        reduced
                          ? { opacity: 0 }
                          : {
                              height: 0,
                              opacity: 0,
                              transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
                            }
                      }
                      className="overflow-hidden"
                    >
                      <div className="mt-0.5 flex flex-col gap-0.5 pl-3 pr-1 pb-1">
                        <Link
                          href="/services"
                          onClick={handleClose}
                          className={`flex min-h-[38px] items-center rounded-[10px] px-2.5 text-[13px] font-medium transition-colors active:scale-[0.98] ${
                            pathname === "/services"
                              ? "bg-white/[0.09] text-ice"
                              : "text-silver/80 hover:text-ice"
                          }`}
                        >
                          All Services
                        </Link>
                        {SERVICES.map((service) => {
                          const href = `/services/${service.slug}`;
                          const active = pathname === href;
                          return (
                            <Link
                              key={service.slug}
                              href={href}
                              onClick={handleClose}
                              className={`flex min-h-[38px] items-center rounded-[10px] px-2.5 text-[13px] leading-snug transition-colors active:scale-[0.98] ${
                                active
                                  ? "bg-white/[0.09] font-medium text-ice"
                                  : "text-silver/80 hover:text-ice"
                              }`}
                            >
                              {service.title}
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {PRIMARY_ITEMS_AFTER.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleClose}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex min-h-[44px] items-center justify-between rounded-[12px] px-3 text-[14px] font-medium tracking-[-0.01em] transition-[color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
                      active ? "text-ice" : "text-silver/90 hover:text-ice"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={reduced ? undefined : "mobile-liquid-active"}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className={`${styles.activeHighlight} pointer-events-none absolute inset-0 rounded-[12px]`}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="relative z-10 h-1.5 w-1.5 rounded-full bg-brand-cyan"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Subtle divider + compact Request a Quote CTA + quick contact actions */}
            <div className="mt-2 border-t border-white/[0.1] pt-2.5">
              <Link
                href="/request-a-quote"
                onClick={handleClose}
                className="group flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] bg-ice px-3.5 text-[13.5px] font-medium text-pure transition-[background-color,transform] duration-150 active:scale-[0.98] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
              >
                <span>Request a Quote</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <a
                  href={siteConfig.contact.telephoneHref}
                  onClick={handleClose}
                  className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-[10px] border border-white/[0.1] bg-white/[0.04] px-2 text-[12.5px] font-medium text-silver transition-[background-color,color,transform] duration-150 active:scale-[0.98] hover:bg-white/[0.09] hover:text-ice focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                  <span>Call us</span>
                </a>
                <a
                  href={siteConfig.contact.emailHref}
                  onClick={handleClose}
                  className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-[10px] border border-white/[0.1] bg-white/[0.04] px-2 text-[12.5px] font-medium text-silver transition-[background-color,color,transform] duration-150 active:scale-[0.98] hover:bg-white/[0.09] hover:text-ice focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
