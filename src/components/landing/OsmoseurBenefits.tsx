import { ScrollToFormButton } from "./ScrollToFormButton";

const ico = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className: "h-6 w-6" };

const BENEFITS = [
  {
    title: "Une eau filtrée en profondeur",
    text: "Ses préfiltres au charbon actif retiennent le chlore, puis la membrane d’osmose inverse retient une large part des substances dissoutes : nitrates, résidus de pesticides, calcaire. L’agence américaine de l’environnement (EPA) cite l’osmose inverse parmi les techniques qui réduisent les PFAS.",
    icon: <svg {...ico}><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" /><path d="M8 14h8" /><path d="M9 17h6" /></svg>,
  },
  {
    title: "Un goût neutre, idéal en cuisine",
    text: "Plus de goût de chlore : une eau agréable à boire, et pour le café, le thé, la cuisine ou les glaçons.",
    icon: <svg {...ico}><path d="M4 9h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z" /><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" /><path d="M8 3v3M12 3v3" /></svg>,
  },
  {
    title: "Fini les packs d’eau",
    text: "Plus de bouteilles à acheter, porter et jeter. Repère : un foyer de 4 personnes qui boit 1,5 L par personne et par jour utilise environ 1 460 bouteilles de 1,5 L par an.",
    icon: <svg {...ico}><path d="M9 3h6v3l2 3v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9l2-3z" /><path d="M4 4l16 16" /></svg>,
  },
  {
    title: "Discret, sous l’évier",
    text: "L’appareil se loge sous l’évier, avec son propre robinet ou un robinet 3 voies. La pose est faite par un professionnel.",
    icon: <svg {...ico}><path d="M3 11h18" /><path d="M5 11v8h14v-8" /><path d="M12 11V5a2 2 0 0 1 4 0" /></svg>,
  },
];

const TO_KNOW = [
  "Filtres et membrane sont à changer régulièrement : demandez le coût annuel de l’entretien dans le devis.",
  "Une partie de l’eau est rejetée pendant la filtration : le taux dépend de l’appareil.",
  "L’eau osmosée est très peu minéralisée : beaucoup d’appareils proposent une cartouche de reminéralisation.",
  "Les performances varient d’un modèle à l’autre : privilégiez un appareil dont les performances sont certifiées.",
];

/** « Les bienfaits d'un osmoseur » — benefits and honest limits. */
export function OsmoseurBenefits() {
  return (
    <section aria-labelledby="bienfaits-osmoseur" className="bg-gradient-to-b from-brand-soft/60 to-white px-4 py-12">
      <div className="mx-auto w-full max-w-[1100px]">
        <p className="text-center text-[0.85rem] font-bold uppercase tracking-[0.12em] text-brand">L’eau de boisson au robinet</p>
        <h2 id="bienfaits-osmoseur" className="mt-1 text-center text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-brand-deep sm:text-[2rem]">
          Pourquoi choisir un osmoseur&nbsp;?
        </h2>
        <p className="mx-auto mt-2 max-w-[40rem] text-center text-[1.05rem] text-zinc-600">
          C’est l’appareil qui filtre le plus finement l’eau que vous buvez, directement à votre robinet de cuisine.
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {BENEFITS.map((b) => (
            <li key={b.title} className="flex gap-4 rounded-[22px] border border-brand-muted/70 bg-white p-5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white">{b.icon}</span>
              <div>
                <h3 className="text-[1.1rem] font-bold text-brand-deep">{b.title}</h3>
                <p className="mt-1 text-[0.96rem] leading-snug text-zinc-600">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-5 rounded-[22px] border border-amber-200/80 bg-[#fffbeb] p-5 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="text-[1.05rem] font-bold text-amber-950">Bon à savoir avant de vous lancer</h3>
            <ul className="mt-2 grid gap-1.5">
              {TO_KNOW.map((t) => (
                <li key={t} className="flex items-start gap-2 text-[0.94rem] leading-snug text-amber-950/80">
                  <span aria-hidden className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  {t}
                </li>
              ))}
            </ul>
            <a
              href="https://www.epa.gov/cleanups/reducing-pfas-your-drinking-water-home-filter"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-[0.82rem] font-semibold text-amber-900 underline underline-offset-2"
            >
              Source PFAS : US EPA, « Reducing PFAS in your drinking water with a home filter » ↗
            </a>
          </div>
          <ScrollToFormButton need="boisson" className="w-full lg:w-auto">
            Devis osmoseur gratuit
          </ScrollToFormButton>
        </div>
      </div>
    </section>
  );
}
