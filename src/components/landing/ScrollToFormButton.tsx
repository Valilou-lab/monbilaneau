"use client";

import type { ReactNode } from "react";
import { preselectNeed } from "@/components/form/preselect";
import { scrollQuoteFormIntoView } from "@/components/form/scrollQuoteFormIntoView";
import type { NeedId } from "@/components/form/types";

type Props = {
  children: ReactNode;
  /** Pre-ticks this need in question 1 (same behaviour as the solution cards). */
  need?: NeedId;
  variant?: "primary" | "white" | "outline";
  className?: string;
};

const VARIANTS = {
  primary: "bg-cta text-white shadow-[0_12px_28px_-10px_rgba(3,105,161,0.55)] hover:bg-cta-hover",
  white: "bg-white text-brand-deep shadow-[0_12px_28px_-12px_rgba(0,0,0,0.35)] hover:bg-brand-soft",
  outline: "border-[2.5px] border-brand bg-white text-brand hover:bg-brand hover:text-white",
} as const;

/** CTA that brings the visitor back to the quote form, without changing the form itself. */
export function ScrollToFormButton({ children, need, variant = "primary", className = "" }: Props) {
  return (
    <button
      type="button"
      onClick={() => (need ? preselectNeed(need) : scrollQuoteFormIntoView(document.getElementById("formulaire-devis")))}
      className={`inline-flex min-h-14 items-center justify-center rounded-full px-7 text-[1.08rem] font-extrabold transition ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
