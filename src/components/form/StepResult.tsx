"use client";

import { SOLUTION_COPY, type Recommendation } from "@/lib/recommendation";
import { FormNavigation } from "./FormNavigation";

type Props = {
  recommendation: Recommendation;
  onNext: () => void;
};

/**
 * « Votre résultat » — probable solution shown before asking for e-mail + phone.
 * Wording stays an orientation (« semble adapté »): no water analysis was made.
 */
export function StepResult({ recommendation, onNext }: Props) {
  const copy = SOLUTION_COPY[recommendation.solution];
  const undecided = recommendation.solution === "a_definir";

  return (
    <div>
      <p className="text-center text-[0.95rem] font-semibold uppercase tracking-[0.08em] text-brand">Votre résultat</p>
      <h2 className="mt-1 text-balance text-center text-[1.45rem] font-extrabold leading-tight tracking-[-0.02em] text-brand-deep sm:text-[1.7rem]">
        {undecided ? (
          <>Un professionnel vous aide à choisir</>
        ) : (
          <>
            D’après vos réponses, <span className="text-brand">{copy.title}</span>{" "}
            {recommendation.solution === "adoucisseur_osmoseur" ? "semblent adaptés" : "semble adapté"} à votre besoin
          </>
        )}
      </h2>
      <p className="mt-2 text-center text-[1rem] leading-snug text-zinc-600">{copy.lead}</p>

      <ul className="mt-5 grid gap-2.5 rounded-[18px] border border-brand-muted bg-brand-soft/50 p-4">
        {copy.benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2.5 text-[1rem] leading-snug text-brand-deep">
            <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[0.65rem] font-bold text-white">
              ✓
            </span>
            {benefit}
          </li>
        ))}
      </ul>

      {recommendation.installToCheck ? (
        <p className="mt-3 rounded-xl border border-amber-200/80 bg-[#fffbeb] px-3.5 py-2.5 text-[0.9rem] leading-snug text-amber-950/80">
          L’installation dépend de votre logement : le professionnel vérifie avec vous ce qui est possible.
        </p>
      ) : null}

      <div className="mt-4 flex items-start gap-3 rounded-[18px] border border-emerald-200 bg-emerald-50 px-4 py-3.5">
        <span aria-hidden className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
          </svg>
        </span>
        <p className="text-[0.95rem] leading-snug text-emerald-950">
          <strong className="font-bold">Un professionnel confirme avec vous par téléphone</strong> et vous
          propose un <strong className="font-bold">devis gratuit et sans engagement</strong>.
        </p>
      </div>

      <FormNavigation onNext={onNext} nextLabel="Recevoir mon devis gratuit" />
    </div>
  );
}
