import { NextResponse } from "next/server";
import { isCompletePostalCode } from "@/lib/location-service";
import { hardnessLevel, nitratesLevel, pesticidesLevel, type Indicator, type WaterReport } from "@/lib/water-quality";

export const runtime = "nodejs";

const HUBEAU = "https://hubeau.eaufrance.fr/api/v1/qualite_eau_potable/resultats_dis";
const PERIOD_MONTHS = 12;

/** SANDRE parameter codes. */
const PARAM = { th: "1345", nitrates: "1340", pesticidesTotal: "6276" } as const;

type HubeauRow = {
  code_prelevement?: string;
  code_parametre?: string;
  resultat_numerique?: number | null;
  resultat_alphanumerique?: string | null;
  libelle_unite?: string | null;
  date_prelevement?: string;
  nom_distributeur?: string | null;
  nom_commune?: string | null;
  conformite_limites_bact_prelevement?: string | null;
  conformite_limites_pc_prelevement?: string | null;
};

type GeoCommune = { nom?: string; code?: string };

function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

async function resolveCommune(postalCode: string, city: string | null): Promise<GeoCommune | null> {
  const res = await fetch(`https://geo.api.gouv.fr/communes?codePostal=${encodeURIComponent(postalCode)}&fields=nom,code`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 86_400 },
  });
  if (!res.ok) return null;
  const communes = (await res.json()) as GeoCommune[];
  if (!Array.isArray(communes) || communes.length === 0) return null;
  if (city) {
    const match = communes.find((c) => normalize(c.nom ?? "") === normalize(city));
    if (match) return match;
  }
  return communes[0] ?? null;
}

async function fetchParam(codeInsee: string, param: string, since: string): Promise<HubeauRow[]> {
  const url = new URL(HUBEAU);
  url.searchParams.set("code_commune", codeInsee);
  url.searchParams.set("code_parametre", param);
  url.searchParams.set("date_min_prelevement", since);
  url.searchParams.set("size", "500");
  url.searchParams.set(
    "fields",
    "code_prelevement,code_parametre,resultat_numerique,resultat_alphanumerique,libelle_unite,date_prelevement,nom_distributeur,nom_commune,conformite_limites_bact_prelevement,conformite_limites_pc_prelevement",
  );
  const res = await fetch(url, { headers: { Accept: "application/json" }, next: { revalidate: 86_400 } });
  // Hub'Eau answers 206 when more pages exist: the first page is enough here.
  if (!res.ok && res.status !== 206) throw new Error(`hubeau_${res.status}`);
  const payload = (await res.json()) as { data?: HubeauRow[] };
  return Array.isArray(payload.data) ? payload.data : [];
}

/** « <0,02 » or « N.D. » mean the substance was not quantified: counted as 0. */
function numericValue(row: HubeauRow): number | null {
  if (typeof row.resultat_numerique === "number" && Number.isFinite(row.resultat_numerique)) return row.resultat_numerique;
  const alpha = row.resultat_alphanumerique?.trim() ?? "";
  if (alpha.startsWith("<") || /^n\.?d/i.test(alpha)) return 0;
  return null;
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

function indicator(rows: HubeauRow[], unit: string, levelOf: (v: number | null) => Indicator["level"], use: "median" | "max"): Indicator {
  const values = rows.map(numericValue).filter((v): v is number => v !== null);
  const dates = rows.map((r) => r.date_prelevement ?? "").filter(Boolean).sort();
  const value = values.length === 0 ? null : use === "max" ? Math.max(...values) : median(values);
  const rounded = value === null ? null : Math.round(value * 100) / 100;
  return { value: rounded, unit, date: dates.at(-1) ?? null, analyses: values.length, level: levelOf(rounded) };
}

/** GET /api/qualite-eau?codePostal=69003&commune=Lyon — public sanitary-control data for the visitor's commune. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const postalCode = params.get("codePostal")?.trim() ?? "";
  const city = params.get("commune")?.trim() || null;
  if (!isCompletePostalCode(postalCode)) return NextResponse.json({ error: "invalid_postal_code" }, { status: 400 });

  try {
    const commune = await resolveCommune(postalCode, city);
    if (!commune?.code) return NextResponse.json({ error: "commune_not_found" }, { status: 404 });

    const since = new Date();
    since.setMonth(since.getMonth() - PERIOD_MONTHS);
    const sinceIso = since.toISOString().slice(0, 10);

    const [th, nitrates, pesticides] = await Promise.all([
      fetchParam(commune.code, PARAM.th, sinceIso),
      fetchParam(commune.code, PARAM.nitrates, sinceIso),
      fetchParam(commune.code, PARAM.pesticidesTotal, sinceIso),
    ]);

    const all = [...th, ...nitrates, ...pesticides];
    const samples = new Map<string, boolean>();
    for (const row of all) {
      if (!row.code_prelevement) continue;
      const nonCompliant = row.conformite_limites_bact_prelevement === "N" || row.conformite_limites_pc_prelevement === "N";
      samples.set(row.code_prelevement, (samples.get(row.code_prelevement) ?? false) || nonCompliant);
    }

    const report: WaterReport = {
      commune: commune.nom ?? city ?? postalCode,
      codeInsee: commune.code,
      distributeur: all.find((r) => r.nom_distributeur)?.nom_distributeur ?? null,
      periodMonths: PERIOD_MONTHS,
      hardness: indicator(th, "°f", hardnessLevel, "median"),
      nitrates: indicator(nitrates, "mg/L", nitratesLevel, "median"),
      pesticides: indicator(pesticides, "µg/L", pesticidesLevel, "max"),
      samples: samples.size,
      nonCompliantSamples: [...samples.values()].filter(Boolean).length,
    };

    return NextResponse.json(report, {
      headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" },
    });
  } catch {
    return NextResponse.json({ error: "lookup_failed" }, { status: 502 });
  }
}
