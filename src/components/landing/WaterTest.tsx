"use client";

import { useState, type FormEvent } from "react";
import { preselectNeed } from "@/components/form/preselect";
import type { NeedId } from "@/components/form/types";
import { fetchCitiesByPostalCode, isCompletePostalCode } from "@/lib/location-service";
import { track } from "@/lib/tracking";
import {
  hardnessLabel,
  HUBEAU_SOURCE_URL,
  nitratesLabel,
  pesticidesLabel,
  type Indicator,
  type Level,
  type WaterReport,
} from "@/lib/water-quality";

type Status = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string } | { kind: "done"; report: WaterReport };

const LEVEL_STYLE: Record<Level, { chip: string; bar: string }> = {
  bon: { chip: "bg-emerald-100 text-emerald-800", bar: "bg-emerald-500" },
  moyen: { chip: "bg-amber-100 text-amber-800", bar: "bg-amber-500" },
  eleve: { chip: "bg-red-100 text-red-800", bar: "bg-red-500" },
  inconnu: { chip: "bg-zinc-100 text-zinc-600", bar: "bg-zinc-300" },
};

type Row = {
  id: "calcaire" | "nitrates" | "pesticides";
  name: string;
  what: string;
  indicator: Indicator;
  label: string;
  scaleMax: number;
  limit: string;
  valueNote: string;
  osmoseur: string;
  adoucisseur: string;
};

function formatValue(v: number) {
  return v.toLocaleString("fr-FR", { maximumFractionDigits: v < 1 ? 2 : 1 });
}

function formatDate(iso: string | null) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

function rowsFor(report: WaterReport): Row[] {
  return [
    {
      id: "calcaire",
      name: "Calcaire",
      what: "Traces blanches, tartre dans la bouilloire et le ballon d’eau chaude",
      indicator: report.hardness,
      label: hardnessLabel(report.hardness.level),
      scaleMax: 50,
      limit: "Pas de limite réglementaire. Repère : moins de 15 °f = peu calcaire, plus de 30 °f = très calcaire.",
      valueNote: "valeur médiane",
      osmoseur: "Fortement réduit au robinet de boisson",
      adoucisseur: "Fortement réduit dans toute la maison",
    },
    {
      id: "nitrates",
      name: "Nitrates",
      what: "Issus surtout des engrais agricoles",
      indicator: report.nitrates,
      label: nitratesLabel(report.nitrates.level),
      scaleMax: 60,
      limit: "Limite de qualité : 50 mg/L.",
      valueNote: "valeur médiane",
      osmoseur: "Fortement réduits dans l’eau de boisson",
      adoucisseur: "Pas d’effet",
    },
    {
      id: "pesticides",
      name: "Pesticides",
      what: "Somme des pesticides recherchés par l’ARS",
      indicator: report.pesticides,
      label: pesticidesLabel(report.pesticides.level),
      scaleMax: 0.6,
      limit: "Limite de qualité : 0,5 µg/L au total, 0,1 µg/L par substance.",
      valueNote: "valeur la plus haute mesurée",
      osmoseur: "Fortement réduits dans l’eau de boisson",
      adoucisseur: "Pas d’effet",
    },
  ];
}

function recommendation(report: WaterReport): { title: string; text: string; needs: NeedId[] } {
  const hard = report.hardness.level === "eleve" || report.hardness.level === "moyen";
  const drinking = report.nitrates.level !== "bon" || report.pesticides.level !== "bon";
  if (report.hardness.level === "eleve" && drinking)
    return {
      title: "Adoucisseur + osmoseur",
      text: "Votre eau est très calcaire et contient des nitrates ou des pesticides : l’adoucisseur protège la maison du calcaire, l’osmoseur filtre l’eau que vous buvez.",
      needs: ["calcaire", "boisson"],
    };
  if (report.hardness.level === "eleve")
    return {
      title: "Un adoucisseur",
      text: "Votre eau est très calcaire : un adoucisseur limite le tartre sur la robinetterie, le ballon d’eau chaude et l’électroménager.",
      needs: ["calcaire"],
    };
  return {
    title: "Un osmoseur",
    text: hard
      ? "Pour une eau de boisson filtrée et moins calcaire au robinet de la cuisine, sans acheter de bouteilles."
      : "Pour une eau de boisson filtrée au robinet de la cuisine, au goût neutre, sans acheter de bouteilles.",
    needs: ["boisson"],
  };
}

function Bar({ widthPct, className }: { widthPct: number; className: string }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
      <div className={`h-full rounded-full ${className}`} style={{ width: `${Math.max(3, Math.min(100, widthPct))}%` }} />
    </div>
  );
}

function ResultRow({ row }: { row: Row }) {
  const { indicator } = row;
  const style = LEVEL_STYLE[indicator.level];
  const pct = indicator.value === null ? 0 : (indicator.value / row.scaleMax) * 100;
  return (
    <li className="rounded-[20px] border border-brand-muted/70 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="text-[1.1rem] font-extrabold text-brand-deep">{row.name}</h4>
        <span className={`rounded-full px-2.5 py-0.5 text-[0.8rem] font-bold ${style.chip}`}>{row.label}</span>
      </div>
      <p className="text-[0.86rem] text-zinc-500">{row.what}</p>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-zinc-50 p-3">
          <p className="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-zinc-500">Avant · votre robinet</p>
          <p className="mt-1 text-[1.5rem] font-extrabold leading-none text-zinc-900">
            {indicator.value === null ? "—" : formatValue(indicator.value)}{" "}
            <span className="text-[0.9rem] font-semibold text-zinc-500">{indicator.value === null ? "" : row.indicator.unit}</span>
          </p>
          <div className="mt-2">
            <Bar widthPct={pct} className={style.bar} />
          </div>
          <p className="mt-1.5 text-[0.75rem] leading-snug text-zinc-500">
            {indicator.analyses > 0
              ? `${row.valueNote} sur ${indicator.analyses} analyse${indicator.analyses > 1 ? "s" : ""}, la dernière le ${formatDate(indicator.date)}`
              : "Pas d’analyse publiée sur les 12 derniers mois"}
          </p>
        </div>
        <div className="rounded-2xl bg-brand-soft/60 p-3">
          <p className="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-brand">Après · avec un traitement</p>
          <p className="mt-1.5 text-[0.92rem] leading-snug text-brand-deep">
            <strong>Osmoseur :</strong> {row.osmoseur}
          </p>
          <div className="mt-1.5">
            <Bar widthPct={indicator.value === null ? 0 : pct * 0.1} className="bg-emerald-500" />
          </div>
          <p className="mt-2 text-[0.92rem] leading-snug text-brand-deep">
            <strong>Adoucisseur :</strong> {row.adoucisseur}
          </p>
        </div>
      </div>
      <p className="mt-2 text-[0.75rem] leading-snug text-zinc-500">{row.limit}</p>
    </li>
  );
}

/** « Testez l'eau de chez vous » — public ARS data by commune, before/after view, then back to the quote form. */
export function WaterTest() {
  const [postalCode, setPostalCode] = useState("");
  const [cities, setCities] = useState<string[]>([]);
  const [city, setCity] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onPostalChange(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 5);
    setPostalCode(digits);
    setCities([]);
    setCity("");
    if (!isCompletePostalCode(digits)) return;
    try {
      const found = await fetchCitiesByPostalCode(digits);
      setCities(found);
      setCity(found[0] ?? "");
    } catch {
      /* the API route resolves the commune by itself if this fails */
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!isCompletePostalCode(postalCode)) {
      setStatus({ kind: "error", message: "Indiquez un code postal à 5 chiffres." });
      return;
    }
    setStatus({ kind: "loading" });
    track("water_test_submitted", { department: postalCode.slice(0, 2) });
    try {
      const res = await fetch(`/api/qualite-eau?codePostal=${postalCode}${city ? `&commune=${encodeURIComponent(city)}` : ""}`);
      if (res.status === 404) throw new Error("Nous n’avons pas trouvé cette commune.");
      if (!res.ok) throw new Error("Les données publiques ne répondent pas pour le moment. Réessayez dans un instant.");
      const report = (await res.json()) as WaterReport;
      track("water_test_result", {
        hardness_level: report.hardness.level,
        nitrates_level: report.nitrates.level,
        pesticides_level: report.pesticides.level,
      });
      setStatus({ kind: "done", report });
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "Une erreur est survenue." });
    }
  }

  function goToForm(needs: NeedId[]) {
    track("water_test_cta", { needs: needs.join(",") });
    for (const need of needs) preselectNeed(need);
  }

  const report = status.kind === "done" ? status.report : null;
  const reco = report ? recommendation(report) : null;
  const noData = report && report.hardness.analyses + report.nitrates.analyses + report.pesticides.analyses === 0;

  return (
    <section id="test-eau" aria-labelledby="test-eau-titre" className="scroll-mt-4 bg-gradient-to-b from-brand-deep to-[#0b3b57] px-4 py-12 text-white">
      <div className="mx-auto w-full max-w-[1000px]">
        <p className="text-center text-[0.85rem] font-bold uppercase tracking-[0.12em] text-brand-muted">Gratuit · sans inscription</p>
        <h2 id="test-eau-titre" className="mt-1 text-center text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-[2.1rem]">
          Testez l’eau de chez vous
        </h2>
        <p className="mx-auto mt-2 max-w-[38rem] text-center text-[1.05rem] leading-snug text-white/85">
          Calcaire, nitrates, pesticides : découvrez les résultats officiels du contrôle sanitaire de votre commune, et ce qu’un osmoseur ou un
          adoucisseur changerait.
        </p>

        <form onSubmit={onSubmit} className="mx-auto mt-6 flex max-w-[34rem] flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="test-eau-cp">
            Code postal
          </label>
          <input
            id="test-eau-cp"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="Votre code postal"
            value={postalCode}
            onChange={(e) => void onPostalChange(e.target.value)}
            className="min-h-14 flex-1 rounded-full border-0 bg-white px-5 text-[1.1rem] text-foreground outline-none ring-2 ring-transparent placeholder:text-zinc-400 focus:ring-brand-muted"
          />
          {cities.length > 1 ? (
            <>
              <label className="sr-only" htmlFor="test-eau-ville">
                Commune
              </label>
              <select
                id="test-eau-ville"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="min-h-14 rounded-full border-0 bg-white px-4 text-[1rem] text-foreground outline-none"
              >
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </>
          ) : null}
          <button
            type="submit"
            disabled={status.kind === "loading"}
            className="inline-flex min-h-14 items-center justify-center rounded-full bg-emerald-400 px-7 text-[1.08rem] font-extrabold text-brand-deep transition hover:bg-emerald-300 disabled:opacity-70"
          >
            {status.kind === "loading" ? "Analyse en cours…" : "Analyser mon eau"}
          </button>
        </form>
        {status.kind === "error" ? <p className="mt-3 text-center text-[0.95rem] font-semibold text-amber-200">{status.message}</p> : null}

        {report && reco ? (
          <div className="mt-8 rounded-[28px] bg-white p-4 text-foreground sm:p-7" aria-live="polite">
            <div className="text-center">
              <p className="text-[0.8rem] font-bold uppercase tracking-[0.1em] text-brand">Votre résultat</p>
              <h3 className="mt-1 text-[1.4rem] font-extrabold leading-tight text-brand-deep sm:text-[1.6rem]">L’eau du robinet à {report.commune}</h3>
              <p className="mt-1 text-[0.95rem] text-zinc-600">
                {report.samples > 0 ? (
                  <>
                    {report.samples} prélèvement{report.samples > 1 ? "s" : ""} analysé{report.samples > 1 ? "s" : ""} sur 12 mois
                    {" · "}
                    <strong className={report.nonCompliantSamples > 0 ? "text-red-700" : "text-emerald-700"}>
                      {report.nonCompliantSamples === 0
                        ? "tous conformes aux limites de qualité"
                        : `${report.nonCompliantSamples} non conforme${report.nonCompliantSamples > 1 ? "s" : ""} à au moins une limite`}
                    </strong>
                  </>
                ) : (
                  "Aucun prélèvement publié sur les 12 derniers mois pour cette commune."
                )}
                {report.distributeur ? <span className="block text-[0.85rem] text-zinc-500">Distributeur : {report.distributeur}</span> : null}
              </p>
            </div>

            {noData ? null : (
              <ul className="mt-5 grid gap-3">
                {rowsFor(report).map((row) => (
                  <ResultRow key={row.id} row={row} />
                ))}
              </ul>
            )}

            <div className="mt-5 grid items-center gap-4 rounded-[22px] bg-brand-soft/70 p-5 sm:grid-cols-[1fr_auto]">
              <div>
                <p className="text-[0.8rem] font-bold uppercase tracking-[0.08em] text-brand">La solution qui semble adaptée</p>
                <p className="mt-0.5 text-[1.3rem] font-extrabold text-brand-deep">{reco.title}</p>
                <p className="mt-1 text-[0.95rem] leading-snug text-zinc-700">{reco.text}</p>
              </div>
              <button
                type="button"
                onClick={() => goToForm(reco.needs)}
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-cta px-7 text-[1.05rem] font-extrabold text-white shadow-[0_12px_28px_-10px_rgba(3,105,161,0.55)] hover:bg-cta-hover"
              >
                Recevoir mon devis gratuit
              </button>
            </div>

            <p className="mt-4 text-[0.78rem] leading-snug text-zinc-500">
              Source : résultats du contrôle sanitaire des ARS (ministère de la Santé), via l’API publique{" "}
              <a href={HUBEAU_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                Hub’Eau
              </a>
              . Ces résultats concernent le réseau public de votre commune, pas votre robinet en particulier. La colonne « Après » indique l’effet
              attendu de chaque traitement : le résultat réel dépend de l’appareil, de ses performances certifiées et de son entretien. Ce test
              n’est pas une analyse de laboratoire.
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
