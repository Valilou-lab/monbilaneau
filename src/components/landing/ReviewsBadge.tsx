import { formatRating, REVIEWS, shouldShowReviews } from "@/config/reviews";

function GoogleG({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="inline-flex text-amber-400" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={className} fill="currentColor">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

function ProvisionalTag() {
  if (REVIEWS.verified) return null;
  return (
    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wide text-amber-800">
      Note provisoire
    </span>
  );
}

/** Compact « ★★★★★ 4,9/5 · Avis Google » line, used in the hero and the desktop photo card. */
export function ReviewsBadge({ tone = "light" }: { tone?: "light" | "card" }) {
  if (!shouldShowReviews()) return null;
  const label = `Note de ${formatRating(REVIEWS.rating)} sur 5 sur Google${REVIEWS.count ? `, ${REVIEWS.count} avis` : ""}`;
  const content = (
    <>
      <GoogleG />
      <Stars />
      <span className="font-extrabold text-zinc-900">{formatRating(REVIEWS.rating)}/5</span>
      <span className="text-zinc-600">{REVIEWS.count ? `· ${REVIEWS.count} avis Google` : "· Avis Google"}</span>
      <ProvisionalTag />
    </>
  );
  const cls = `inline-flex flex-wrap items-center justify-center gap-1.5 text-[0.92rem] ${
    tone === "card" ? "rounded-full bg-white/95 px-3.5 py-1.5 shadow-sm" : ""
  }`;
  return REVIEWS.profileUrl ? (
    <a href={REVIEWS.profileUrl} target="_blank" rel="noopener noreferrer" aria-label={label} className={cls}>
      {content}
    </a>
  ) : (
    <p aria-label={label} className={cls}>
      {content}
    </p>
  );
}

/** Full reviews section: score + real reviews. Renders nothing in production until reviews are verified. */
export function ReviewsSection() {
  if (!shouldShowReviews()) return null;
  return (
    <section aria-labelledby="avis-titre" className="bg-white px-4 py-12">
      <div className="mx-auto w-full max-w-[1000px] text-center">
        <h2 id="avis-titre" className="text-[1.6rem] font-extrabold tracking-[-0.02em] text-brand-deep sm:text-[1.9rem]">
          Ils ont demandé leur devis
        </h2>
        <div className="mt-5 inline-flex flex-col items-center gap-2 rounded-[24px] border border-brand-muted/70 bg-brand-soft/40 px-8 py-5">
          <div className="flex items-center gap-2">
            <GoogleG className="h-6 w-6" />
            <span className="text-[2.4rem] font-extrabold leading-none text-zinc-900">{formatRating(REVIEWS.rating)}</span>
            <span className="text-[1.1rem] font-semibold text-zinc-500">/5</span>
          </div>
          <Stars className="h-5 w-5" />
          <p className="text-[0.95rem] text-zinc-600">{REVIEWS.count ? `${REVIEWS.count} avis sur Google` : "Avis Google"}</p>
          <ProvisionalTag />
        </div>

        {REVIEWS.items.length > 0 ? (
          <ul className="mt-8 grid gap-4 text-left sm:grid-cols-3">
            {REVIEWS.items.map((r) => (
              <li key={`${r.author}-${r.date}`} className="rounded-[20px] border border-brand-muted/70 bg-white p-5">
                <Stars />
                <p className="mt-2 text-[0.98rem] leading-snug text-zinc-700">« {r.text} »</p>
                <p className="mt-3 text-[0.88rem] font-semibold text-zinc-500">
                  {r.author} · {new Date(r.date).toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
                </p>
              </li>
            ))}
          </ul>
        ) : null}

        {REVIEWS.verified ? (
          <p className="mx-auto mt-4 max-w-[36rem] text-[0.82rem] leading-snug text-zinc-500">
            Avis issus de notre fiche Google. Cliquez sur la note pour les lire tous.
          </p>
        ) : (
          <p className="mx-auto mt-4 max-w-[36rem] text-[0.82rem] leading-snug text-amber-800">
            Aperçu de mise en page : cette note n’est pas encore issue de vrais avis et n’est pas affichée sur le site en production.
          </p>
        )}
      </div>
    </section>
  );
}
