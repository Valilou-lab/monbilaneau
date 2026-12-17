/**
 * Google reviews shown on the landing page.
 *
 * ⚠️ Displaying a rating that does not come from real, verifiable reviews is a
 * misleading commercial practice (Code de la consommation, art. L121-2 ff. and
 * L111-7-2; Google Ads policy « Misrepresentation »). As long as `verified` is
 * false, the rating is only rendered outside Vercel production (local dev and
 * preview deployments), with a visible « note provisoire » tag, so the design
 * can be reviewed without publishing a fake score.
 *
 * Go-live checklist once the Google Business profile has real reviews:
 *   1. copy the exact rating and the number of reviews from the Google profile;
 *   2. paste a few real reviews below (first name + initial, date, text as written);
 *   3. set `profileUrl` to the public Google profile and `verified` to true.
 */
export type Review = {
  author: string;
  /** ISO date of the review on Google. */
  date: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
};

export const REVIEWS = {
  verified: false,
  /** Placeholder value requested on 16/12/2026, to be replaced by the real Google rating. */
  rating: 4.9,
  /** Number of Google reviews, null until known. */
  count: null as number | null,
  profileUrl: null as string | null,
  items: [] as Review[],
} as const;

/** Server-side only: Vercel sets VERCEL_ENV to "production" on the live domain. */
export function shouldShowReviews(): boolean {
  if (REVIEWS.verified) return true;
  return process.env.VERCEL_ENV !== "production";
}

export function formatRating(value: number): string {
  return value.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
