"use client";

import type { ReactNode } from "react";
import { preselectNeed } from "@/components/form/preselect";
import type { NeedId } from "@/components/form/types";

type Solution = {
  id: "filtre" | "osmoseur" | "adoucisseur";
  need: NeedId;
  name: string;
  forWhat: string;
  pitch: string;
  benefits: string[];
  toKnow: string;
  featured?: boolean;
  icon: ReactNode;
};

const ico = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className: "h-7 w-7" };

const SOLUTIONS: Solution[] = [
  {
    id: "filtre",
    need: "gout_odeur",
    name: "Le filtre",
    forWhat: "Pour le goût et l’odeur",
    pitch: "La solution simple pour une eau plus agréable à boire, sans gros travaux.",
    benefits: ["Réduit le goût et l’odeur de chlore (filtres au charbon actif)", "En carafe, sur le robinet ou sous l’évier", "Petit budget pour commencer"],
    toKnow: "Cartouche à changer régulièrement. N’adoucit pas l’eau de toute la maison.",
    icon: (
      <svg {...ico}><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" /><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" /></svg>
    ),
  },
  {
    id: "osmoseur",
    need: "boisson",
    name: "L’osmoseur",
    forWhat: "Pour l’eau de boisson",
    pitch: "Une eau filtrée et légère directement au robinet de la cuisine : fini les packs d’eau à porter.",
    benefits: [
      "Retient une large part des substances dissoutes dans l’eau",
      "Moins de bouteilles plastique à acheter, porter et jeter",
      "Une eau au goût neutre pour boire, cuisiner, le thé ou le café",
      "Installé sous l’évier, avec son propre robinet",
    ],
    toKnow: "Filtres et membrane à remplacer, une partie de l’eau est rejetée. Les performances dépendent de l’appareil.",
    featured: true,
    icon: (
      <svg {...ico}><path d="M6 3h12l-1.6 16.2A2 2 0 0 1 14.4 21H9.6a2 2 0 0 1-2-1.8z" /><path d="M6.6 9h10.8" /><path d="M12 12.5v3" /></svg>
    ),
  },
  {
    id: "adoucisseur",
    need: "calcaire",
    name: "L’adoucisseur",
    forWhat: "Contre le calcaire",
    pitch: "Moins de calcaire dans toute la maison : robinets, douche, bouilloire et appareils.",
    benefits: ["Réduit la dureté de l’eau sur toute l’installation", "Limite le tartre dans le ballon d’eau chaude et l’électroménager", "Moins de traces blanches à nettoyer"],
    toKnow: "Installé sur l’arrivée d’eau par un professionnel, sel à recharger. Ne traite pas le goût ni les autres substances.",
    icon: (
      <svg {...ico}><path d="M3.5 11 12 4l8.5 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M12 12s2.5 2.7 2.5 4.4a2.5 2.5 0 0 1-5 0C9.5 14.7 12 12 12 12z" /></svg>
    ),
  },
];

type Cell = "oui" | "non" | "partiel";
const ROWS: { label: string; values: [Cell | string, Cell | string, Cell | string] }[] = [
  { label: "Eau de boisson", values: ["partiel", "oui", "non"] },
  { label: "Goût / odeur de chlore", values: ["oui", "oui", "non"] },
  { label: "Calcaire", values: ["Selon le filtre", "Au robinet équipé", "Toute la maison"] },
  { label: "Installation", values: ["Aucune à légère", "Sous l’évier", "Arrivée d’eau, par un pro"] },
  { label: "Entretien", values: ["Cartouche", "Filtres et membrane", "Sel"] },
];

function CellView({ value }: { value: string }) {
  if (value === "oui")
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700" aria-label="Oui">
        ✓
      </span>
    );
  if (value === "non")
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400" aria-label="Non">
        –
      </span>
    );
  if (value === "partiel") return <span className="text-[0.85rem] font-semibold text-amber-700">En partie</span>;
  return <span className="text-[0.85rem] leading-snug text-zinc-700">{value}</span>;
}

/** « Quelle solution pour quel besoin ? » — the three product families, osmoseur first. */
export function Solutions() {
  return (
    <section aria-labelledby="solutions-titre" className="bg-white px-4 py-12">
      <div className="mx-auto w-full max-w-[1100px]">
        <h2 id="solutions-titre" className="text-center text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-brand-deep sm:text-[2rem]">
          Quelle solution pour votre eau&nbsp;?
        </h2>
        <p className="mx-auto mt-2 max-w-[38rem] text-center text-[1.05rem] text-zinc-600">
          Trois familles d’appareils, trois besoins différents. Comparez ce que chacune change chez vous.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3 lg:items-start">
          {[SOLUTIONS[1]!, SOLUTIONS[0]!, SOLUTIONS[2]!].map((s) => (
            <article
              key={s.id}
              className={`relative flex flex-col rounded-[24px] border p-6 ${
                s.featured
                  ? "border-brand bg-gradient-to-b from-brand-soft to-white shadow-[0_18px_40px_-22px_rgba(3,105,161,0.55)] lg:order-2 lg:-mt-3"
                  : `border-brand-muted/70 bg-white ${s.id === "filtre" ? "lg:order-1" : "lg:order-3"}`
              }`}
            >
              {s.featured ? (
                <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-[0.8rem] font-bold text-white">L’eau filtrée au robinet</span>
              ) : null}
              <div className="flex items-center gap-3">
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${s.featured ? "bg-brand text-white" : "bg-brand-soft text-brand"}`}>{s.icon}</span>
                <div>
                  <h3 className="text-[1.3rem] font-extrabold tracking-[-0.01em] text-brand-deep">{s.name}</h3>
                  <p className="text-[0.95rem] font-semibold text-brand">{s.forWhat}</p>
                </div>
              </div>
              <p className="mt-4 text-[1.02rem] leading-snug text-zinc-700">{s.pitch}</p>
              <ul className="mt-4 grid gap-2">
                {s.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[0.98rem] leading-snug text-zinc-800">
                    <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[0.65rem] font-bold text-white">
                      ✓
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-xl bg-zinc-50 px-3.5 py-2.5 text-[0.88rem] leading-snug text-zinc-600">
                <strong className="font-semibold text-zinc-700">Bon à savoir&nbsp;:</strong> {s.toKnow}
              </p>
              <button
                type="button"
                onClick={() => preselectNeed(s.need)}
                className={`mt-5 inline-flex min-h-14 w-full items-center justify-center rounded-full px-5 text-[1.05rem] font-extrabold transition ${
                  s.featured
                    ? "bg-cta text-white shadow-[0_12px_28px_-10px_rgba(3,105,161,0.55)] hover:bg-cta-hover"
                    : "border-[2.5px] border-brand bg-white text-brand hover:bg-brand hover:text-white"
                }`}
              >
                Devis {s.id === "filtre" ? "filtre" : s.id === "osmoseur" ? "osmoseur" : "adoucisseur"} gratuit
              </button>
            </article>
          ))}
        </div>

        <div className="mt-10 overflow-x-auto rounded-[20px] border border-brand-muted/70">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <caption className="sr-only">Comparatif filtre, osmoseur et adoucisseur</caption>
            <thead>
              <tr className="bg-brand-soft/60 text-[0.95rem] text-brand-deep">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Ce que ça change
                </th>
                <th scope="col" className="px-4 py-3 text-center font-bold">Filtre</th>
                <th scope="col" className="bg-brand-soft px-4 py-3 text-center font-extrabold">Osmoseur</th>
                <th scope="col" className="px-4 py-3 text-center font-bold">Adoucisseur</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="border-t border-brand-muted/40">
                  <th scope="row" className="px-4 py-3 text-[0.95rem] font-semibold text-zinc-800">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={i} className={`px-4 py-3 text-center ${i === 1 ? "bg-brand-soft/40" : ""}`}>
                      <CellView value={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-center text-[0.82rem] leading-snug text-zinc-500">
          Repères généraux : les résultats dépendent de chaque appareil, de ses performances certifiées et de votre eau. Le professionnel vérifie
          la solution adaptée à votre logement.
        </p>
      </div>
    </section>
  );
}
