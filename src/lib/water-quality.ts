/**
 * « Testez l'eau de chez vous » — shared types and reading grid.
 *
 * Data: Hub'Eau « Qualité de l'eau potable » (results of the ARS sanitary
 * control, open data from the French Ministry of Health).
 * Regulatory limits: arrêté du 11 janvier 2007, annexe I (nitrates 50 mg/L,
 * pesticides 0,10 µg/L per substance and 0,50 µg/L in total).
 * The hardness scale below is an indicative reading grid, not a regulatory one
 * (there is no limit for hardness in tap water).
 */

export type Level = "bon" | "moyen" | "eleve" | "inconnu";

export type Indicator = {
  value: number | null;
  unit: string;
  /** ISO date of the most recent analysis used. */
  date: string | null;
  analyses: number;
  level: Level;
};

export type WaterReport = {
  commune: string;
  codeInsee: string;
  distributeur: string | null;
  periodMonths: number;
  hardness: Indicator; // TH, °f
  nitrates: Indicator; // mg/L
  pesticides: Indicator; // total, µg/L
  samples: number;
  nonCompliantSamples: number;
};

export const HUBEAU_SOURCE_URL = "https://hubeau.eaufrance.fr/page/api-qualite-eau-potable";

export function hardnessLevel(th: number | null): Level {
  if (th === null) return "inconnu";
  if (th < 15) return "bon";
  if (th < 30) return "moyen";
  return "eleve";
}

export function nitratesLevel(mgL: number | null): Level {
  if (mgL === null) return "inconnu";
  if (mgL < 10) return "bon";
  if (mgL <= 50) return "moyen";
  return "eleve";
}

export function pesticidesLevel(ugL: number | null): Level {
  if (ugL === null) return "inconnu";
  if (ugL === 0) return "bon";
  if (ugL <= 0.5) return "moyen";
  return "eleve";
}

export function hardnessLabel(level: Level): string {
  return { bon: "Peu calcaire", moyen: "Calcaire", eleve: "Très calcaire", inconnu: "Pas de donnée récente" }[level];
}

export function nitratesLabel(level: Level): string {
  return { bon: "Faible", moyen: "Présents, sous la limite", eleve: "Au-dessus de la limite", inconnu: "Pas de donnée récente" }[level];
}

export function pesticidesLabel(level: Level): string {
  return { bon: "Non détectés", moyen: "Traces détectées", eleve: "Au-dessus de la limite", inconnu: "Pas de donnée récente" }[level];
}
