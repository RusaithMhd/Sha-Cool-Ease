"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  className?: string;
  showArrow?: boolean;
  cursorLabel?: string;
}

export function MagneticButton({
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  children,
  className = "",
  showArrow = true,
}: MagneticButtonProps) {
  const baseStyles =
    "group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[4px] px-5.5 py-3 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] select-none focus-visible:outline-2 focus-visible:outline-brand-cyan disabled:opacity-40 disabled:pointer-events-none";

  const variantStyles =
    variant === "primary"
      ? "bg-ice text-pure border border-ice hover:bg-brand-cyan hover:border-brand-cyan"
      : "bg-transparent text-ice border border-border-strong hover:border-brand-cyan hover:bg-carbon";

  const inner = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-[18px] w-[18px] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${baseStyles} ${variantStyles} ${className}`}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {inner}
    </button>
  );
}
