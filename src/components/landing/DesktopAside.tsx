import Image from "next/image";
import { ReviewsBadge } from "./ReviewsBadge";

const POINTS = ["6 questions, résultat immédiat", "Devis gratuit et sans engagement", "Des professionnels de votre secteur"];

/** Desktop right column — full-height lifestyle photo (hidden on mobile), with a reassurance card. */
export function DesktopAside() {
  return (
    <aside className="relative hidden overflow-hidden bg-brand-soft lg:block lg:min-h-screen">
      <Image
        src="/images/hero-eau-cuisine.webp"
        alt="Une femme boit un verre d’eau dans sa cuisine"
        fill
        priority
        sizes="50vw"
        className="object-cover object-[60%_30%]"
      />
      <div className="sticky top-0 h-screen">
      <div className="absolute inset-x-8 bottom-8 rounded-[24px] bg-white/92 p-6 shadow-[0_24px_60px_-24px_rgba(12,74,110,0.6)] backdrop-blur">
        <p className="text-[1.25rem] font-extrabold leading-tight tracking-[-0.01em] text-brand-deep">
          Une eau filtrée au robinet, pour boire et cuisiner
        </p>
        <ul className="mt-3 grid gap-1.5">
          {POINTS.map((p) => (
            <li key={p} className="flex items-center gap-2 text-[0.98rem] text-zinc-700">
              <span aria-hidden className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[0.65rem] font-bold text-white">
                ✓
              </span>
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-3 flex">
          <ReviewsBadge />
        </div>
      </div>
      </div>
    </aside>
  );
}
