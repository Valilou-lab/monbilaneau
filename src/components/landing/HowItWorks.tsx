import { SOLUTION_COPY } from "@/lib/recommendation";
import { ScrollToFormButton } from "./ScrollToFormButton";

const STEPS = [
  {
    title: "5 questions sur votre besoin",
    text: "Calcaire, eau de boisson, goût, type de logement, taille du foyer et code postal. Aucune question technique.",
    time: "≈ 1 minute",
  },
  {
    title: "Votre résultat, tout de suite",
    text: "Nous vous indiquons la solution qui semble la plus adaptée (osmoseur, adoucisseur, filtre) et ce qu’elle change chez vous.",
    time: "Immédiat",
  },
  {
    title: "Les professionnels de votre secteur",
    text: "Vous voyez le nom des professionnels qui interviennent chez vous avant d’envoyer quoi que ce soit. Rien n’est transmis sans votre accord.",
    time: "Vous choisissez",
  },
  {
    title: "Un devis gratuit par téléphone",
    text: "Le conseiller étudie votre logement avec vous, répond à vos questions et vous propose un devis. Vous restez libre de refuser.",
    time: "Sans engagement",
  },
];

const YOU_GET = [
  "La solution qui correspond à votre besoin, expliquée simplement",
  "Le nom des professionnels de votre secteur, avant tout envoi",
  "Un devis gratuit et sans engagement, adapté à votre logement",
  "Les 3 bonnes questions à poser au conseiller",
];

/** « Comment fonctionne le formulaire » + what the visitor gets at the end. */
export function HowItWorks() {
  return (
    <section aria-labelledby="comment-ca-marche" className="bg-brand-soft/50 px-4 py-12">
      <div className="mx-auto w-full max-w-[1100px]">
        <p className="text-center text-[0.85rem] font-bold uppercase tracking-[0.12em] text-brand">Simple et gratuit</p>
        <h2 id="comment-ca-marche" className="mt-1 text-center text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-brand-deep sm:text-[2rem]">
          Comment fonctionne le formulaire&nbsp;?
        </h2>
        <p className="mx-auto mt-2 max-w-[38rem] text-center text-[1.05rem] text-zinc-600">
          Pas d’inscription, pas de démarchage surprise : vous avancez à votre rythme et vous décidez à chaque étape.
        </p>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative rounded-[22px] border border-brand-muted/70 bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-[1.05rem] font-extrabold text-white">
                  {index + 1}
                </span>
                <span className="rounded-full bg-brand-soft px-2.5 py-1 text-[0.78rem] font-bold text-brand">{step.time}</span>
              </div>
              <h3 className="mt-3 text-[1.1rem] font-bold leading-snug text-brand-deep">{step.title}</h3>
              <p className="mt-1.5 text-[0.96rem] leading-snug text-zinc-600">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid items-center gap-6 rounded-[28px] bg-brand-deep p-6 text-white sm:p-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h3 className="text-[1.4rem] font-extrabold leading-tight tracking-[-0.01em] sm:text-[1.6rem]">Ce que vous obtenez à la fin</h3>
            <ul className="mt-4 grid gap-2.5">
              {YOU_GET.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[1rem] leading-snug text-white/90">
                  <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[0.65rem] font-bold text-brand-deep">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <ScrollToFormButton variant="white" className="mt-6 w-full sm:w-auto">
              Je découvre ma solution
            </ScrollToFormButton>
          </div>

          {/* Illustration of the result screen, same wording as the form's « Votre résultat » step. */}
          <div aria-hidden className="rounded-[22px] bg-white p-5 text-foreground shadow-[0_24px_50px_-24px_rgba(0,0,0,0.5)]">
            <p className="text-center text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-brand">Votre résultat</p>
            <p className="mt-1 text-center text-[1.15rem] font-extrabold leading-tight text-brand-deep">
              D’après vos réponses, <span className="text-brand">un osmoseur</span> semble adapté à votre besoin
            </p>
            <ul className="mt-4 grid gap-2 rounded-[16px] border border-brand-muted bg-brand-soft/50 p-3.5">
              {SOLUTION_COPY.osmoseur.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-[0.92rem] leading-snug text-brand-deep">
                  <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[0.55rem] font-bold text-white">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-3 rounded-[14px] border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-[0.88rem] leading-snug text-emerald-950">
              <strong>Un professionnel confirme avec vous par téléphone</strong> et vous propose un devis gratuit et sans engagement.
            </p>
            <p className="mt-2 text-center text-[0.75rem] text-zinc-400">Exemple d’écran de résultat</p>
          </div>
        </div>
      </div>
    </section>
  );
}
