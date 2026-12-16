import { ReviewsBadge } from "./ReviewsBadge";
import { ScrollToFormButton } from "./ScrollToFormButton";

export function FinalCta() {
  return (
    <section className="px-4 pb-10 pt-2">
      <div className="mx-auto w-full max-w-[1000px] rounded-[28px] bg-gradient-to-br from-brand to-brand-deep px-6 py-10 text-center text-white sm:px-10">
        <h2 className="text-balance text-[1.7rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-[2.1rem]">
          Votre prochain verre d’eau peut être différent
        </h2>
        <p className="mx-auto mt-2 max-w-[34rem] text-[1.05rem] leading-snug text-white/85">
          6 questions, votre résultat tout de suite, et un devis gratuit et sans engagement d’un professionnel de votre secteur.
        </p>
        <ScrollToFormButton variant="white" className="mt-6 w-full sm:w-auto">
          Je demande mon devis gratuit
        </ScrollToFormButton>
        <div className="mt-4 flex justify-center">
          <ReviewsBadge tone="card" />
        </div>
      </div>
    </section>
  );
}
