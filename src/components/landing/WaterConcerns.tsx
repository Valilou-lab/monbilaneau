type Fact = {
  figure: string;
  title: string;
  detail: string;
  source: { label: string; href: string };
};

const FACTS: Fact[] = [
  {
    figure: "92 %",
    title: "des prélèvements contiennent du TFA, un « polluant éternel » (PFAS)",
    detail:
      "Campagne nationale de l’Anses : 35 PFAS recherchés dans plus de 600 prélèvements d’eau du robinet. La grande majorité des concentrations restent sous les limites réglementaires, mais ces molécules sont très persistantes.",
    source: {
      label: "Anses, décembre 2025",
      href: "https://www.anses.fr/fr/content/pfas-les-resultats-de-la-campagne-nationale-de-mesure-dans-leau-destinee-la-consommation",
    },
  },
  {
    figure: "19,2 millions",
    title: "de Français ont reçu au moins une fois une eau non conforme pour les pesticides en 2024",
    detail:
      "Soit 28,5 % de la population. « Non conforme » ne veut pas dire « impropre à la consommation » : les restrictions de consommation sont restées très rares. La part de la population toujours servie en eau conforme est passée de 84,6 % en 2022 à 71,5 % en 2024, en partie parce que davantage de molécules sont recherchées.",
    source: {
      label: "Ministère de la Santé (DGS), bilan 2024 publié en décembre 2025",
      href: "https://www.actu-environnement.com/media/pdf/dit-aujourdhui/1753-bilan-qualite-pesticides-2024.pdf",
    },
  },
  {
    figure: "1 sur 2",
    title: "prélèvements contient un résidu du chlorothalonil, un fongicide interdit depuis 2020",
    detail: "Lors de la campagne de l’Anses, un tiers des échantillons dépassaient la limite de qualité de 0,1 µg/L pour cette molécule.",
    source: {
      label: "Anses, avril 2023 (synthèse vie-publique.fr)",
      href: "https://www.vie-publique.fr/en-bref/288981-des-traces-de-chlorothalonil-r471811-dans-leau-potable-du-robinet",
    },
  },
  {
    figure: "Bouteille",
    title: "L’eau en bouteille n’est pas une garantie non plus",
    detail:
      "En mai 2025, une commission d’enquête du Sénat a mis en évidence des traitements non autorisés sur des eaux minérales de grandes marques. Sans compter le plastique à acheter, porter et jeter.",
    source: {
      label: "Sénat, rapport de la commission d’enquête, mai 2025 (Public Sénat)",
      href: "https://www.publicsenat.fr/actualites/sante/scandale-des-eaux-en-bouteille-un-rapport-du-senat-epingle-la-strategie-de-dissimulation-du-gouvernement-face-aux-derives-de-nestle-waters",
    },
  },
];

/** « Où en est l'eau du robinet ? » — public, sourced facts, worded without alarmism. */
export function WaterConcerns() {
  return (
    <section aria-labelledby="eau-aujourdhui" className="bg-white px-4 py-12">
      <div className="mx-auto w-full max-w-[1100px]">
        <p className="text-center text-[0.85rem] font-bold uppercase tracking-[0.12em] text-brand">Ce que disent les rapports publics</p>
        <h2 id="eau-aujourdhui" className="mt-1 text-center text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-brand-deep sm:text-[2rem]">
          Où en est l’eau du robinet en France&nbsp;?
        </h2>
        <p className="mx-auto mt-3 max-w-[44rem] text-center text-[1.05rem] leading-relaxed text-zinc-600">
          L’eau du robinet est l’un des aliments les plus contrôlés en France et reste potable dans la très grande majorité des
          communes. Mais les dernières études publiques expliquent pourquoi de plus en plus de foyers veulent aller plus loin pour leur
          eau de boisson.
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {FACTS.map((fact) => (
            <li key={fact.figure} className="flex flex-col rounded-[22px] border border-brand-muted/70 bg-white p-5 sm:p-6">
              <p className="text-[2rem] font-extrabold leading-none tracking-[-0.02em] text-brand">{fact.figure}</p>
              <h3 className="mt-2 text-[1.08rem] font-bold leading-snug text-brand-deep">{fact.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-snug text-zinc-600">{fact.detail}</p>
              <a
                href={fact.source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1 pt-3 text-[0.84rem] font-semibold text-brand underline-offset-2 hover:underline"
              >
                Source : {fact.source.label} ↗
              </a>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-6 max-w-[44rem] rounded-2xl bg-brand-soft/60 px-5 py-4 text-center text-[0.95rem] leading-snug text-brand-deep">
          Vous voulez connaître l’eau de votre commune&nbsp;? Les résultats officiels du contrôle sanitaire sont publics sur{" "}
          <a href="https://www.sante.fr/eau-du-robinet" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
            sante.fr
          </a>
          .
        </p>
      </div>
    </section>
  );
}
