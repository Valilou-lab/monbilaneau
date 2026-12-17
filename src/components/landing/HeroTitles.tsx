import { ReviewsBadge } from "./ReviewsBadge";

export function HeroTitles({ className = "" }: { className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      <p className="mb-2 text-[0.8rem] font-bold uppercase tracking-[0.12em] text-brand">Osmoseur · Adoucisseur · Filtre</p>
      <h1 className="mx-auto text-balance text-[clamp(1.6rem,6.6vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
        <span className="block text-zinc-900">Une meilleure eau au robinet,</span>
        <span className="block text-brand">sans porter de packs</span>
      </h1>
      <p className="mx-auto mt-3 hidden max-w-[30rem] text-[1.05rem] leading-snug text-zinc-600 sm:block">
        Répondez à 6 questions : on vous indique la solution adaptée à votre eau, et un professionnel de votre secteur vous propose un
        devis gratuit.
      </p>
      <div className="mt-2.5 flex justify-center">
        <ReviewsBadge />
      </div>
      <a href="#test-eau" className="mt-2 inline-block text-[0.95rem] font-semibold text-brand underline underline-offset-4 hover:text-brand-deep">
        Ou testez d’abord l’eau de votre commune ↓
      </a>
    </div>
  );
}
