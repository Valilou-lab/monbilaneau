/**
 * Probable solution from the questionnaire answers.
 * Shown to the visitor as an orientation (« semble adapté »), never as a diagnosis,
 * and sent to the eligibility / lead APIs so buyers can route and price the lead.
 * Shared by the browser and the server (the server recomputes it, never trusts the client).
 */

export type SolutionId = "osmoseur" | "adoucisseur" | "filtre" | "adoucisseur_osmoseur" | "a_definir";
export type LeadTier = "A" | "B" | "C";

export type RecommendationInput = {
  needs: readonly string[];
  housing: string;
  occupancy: string;
  household?: string;
};

export type Recommendation = {
  solution: SolutionId;
  /** A = best value for buyers, C = to qualify by phone. */
  tier: LeadTier;
  /** Installation must be checked (apartment / tenant for a softener). */
  installToCheck: boolean;
};

export function recommend({ needs, housing, occupancy }: RecommendationInput): Recommendation {
  const calcaire = needs.includes("calcaire");
  const boisson = needs.includes("boisson");
  const gout = needs.includes("gout_odeur");
  const owner = occupancy === "proprietaire";
  const house = housing === "maison";
  const softenerEasy = owner && house;

  if (calcaire && boisson) {
    return { solution: "adoucisseur_osmoseur", tier: softenerEasy ? "A" : "B", installToCheck: !softenerEasy };
  }
  if (calcaire) {
    // A softener needs the main water inlet: harder in an apartment or for a tenant.
    if (!owner && !house) return { solution: "osmoseur", tier: "C", installToCheck: true };
    return { solution: "adoucisseur", tier: softenerEasy ? "A" : "B", installToCheck: !softenerEasy };
  }
  if (boisson) return { solution: "osmoseur", tier: owner ? "A" : "B", installToCheck: false };
  if (gout) return { solution: "filtre", tier: "C", installToCheck: false };
  return { solution: "a_definir", tier: "C", installToCheck: false };
}

export const SOLUTION_COPY: Record<SolutionId, { title: string; lead: string; benefits: string[] }> = {
  osmoseur: {
    title: "un osmoseur",
    lead: "Pour une eau filtrée et légère directement au robinet de la cuisine.",
    benefits: [
      "Retient une large part des substances dissoutes dans l’eau",
      "Moins de bouteilles plastique à acheter et à porter",
      "Une eau au goût neutre pour boire et cuisiner",
    ],
  },
  adoucisseur: {
    title: "un adoucisseur",
    lead: "Pour réduire le calcaire dans toute la maison.",
    benefits: [
      "Moins de traces blanches sur la robinetterie et la douche",
      "Limite le tartre dans le ballon d’eau chaude et l’électroménager",
      "Réglé par un professionnel selon la dureté de votre eau",
    ],
  },
  filtre: {
    title: "un filtre",
    lead: "Pour une eau plus agréable à boire, sans gros travaux.",
    benefits: [
      "Réduit le goût et l’odeur de chlore (filtres au charbon actif)",
      "En carafe, sur le robinet ou sous l’évier",
      "Une solution simple pour commencer",
    ],
  },
  adoucisseur_osmoseur: {
    title: "un adoucisseur + un osmoseur",
    lead: "Le duo le plus complet : moins de calcaire partout, et une eau filtrée pour boire.",
    benefits: [
      "L’adoucisseur limite le calcaire dans toute la maison",
      "L’osmoseur filtre l’eau de boisson au robinet de la cuisine",
      "Un seul professionnel pour étudier les deux",
    ],
  },
  a_definir: {
    title: "une solution à définir ensemble",
    lead: "Filtre, osmoseur ou adoucisseur : un professionnel vous aide à choisir selon votre eau et votre logement.",
    benefits: [
      "Il identifie ce qui vous gêne vraiment",
      "Il vous explique les solutions possibles et leur entretien",
      "Il vous propose un devis adapté",
    ],
  },
};
