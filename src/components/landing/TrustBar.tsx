const ITEMS = ["Devis gratuit", "Sans engagement", "Professionnels de votre secteur", "Vos données transmises seulement avec votre accord"];

/** Thin reassurance strip under the hero/form block (desktop and mobile). */
export function TrustBar() {
  return (
    <div className="border-y border-brand-muted/50 bg-white px-4 py-4">
      <ul className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {ITEMS.map((item) => (
          <li key={item} className="flex items-center gap-2 text-[0.95rem] font-semibold text-brand-deep">
            <span aria-hidden className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[0.65rem] font-bold text-white">
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
