import { SITE } from "@/config/site";

const FAQ = [
  {
    question: `Qui êtes-vous ?`,
    answer: `${SITE.name} est un service privé de mise en relation. Nous ne fabriquons ni ne vendons d’appareils, et nous ne sommes ni un organisme public ni un laboratoire.`,
  },
  {
    question: "Qui va me contacter ?",
    answer:
      "Uniquement les professionnels dont le nom s’affiche à la fin du formulaire, et seulement si vous cochez la case de consentement. Sans votre accord, vos coordonnées ne sont transmises à personne.",
  },
  {
    question: "Le devis est-il gratuit ?",
    answer: "Oui. Le devis est gratuit et sans engagement : le professionnel étudie votre projet, vous êtes libre de l’accepter ou non.",
  },
  {
    question: "Comment fonctionne un osmoseur ?",
    answer:
      "L’eau du réseau passe d’abord par des préfiltres (sédiments, charbon actif), puis par une membrane très fine qui retient une large part des substances dissoutes. L’eau filtrée arrive à un robinet dédié ou à un robinet 3 voies, et l’eau qui a servi à nettoyer la membrane part à l’égout.",
  },
  {
    question: "Faut-il percer le plan de travail ?",
    answer:
      "Pour un robinet dédié, il faut en général un perçage. Avec un robinet 3 voies, qui remplace votre robinet actuel, ce n’est pas nécessaire. Le professionnel vous indique ce qui est possible dans votre cuisine.",
  },
  {
    question: "Je suis locataire, est-ce possible ?",
    answer:
      "Oui, la demande de devis est ouverte aux locataires. Demandez simplement l’accord de votre propriétaire avant l’installation, surtout pour un adoucisseur, raccordé à l’arrivée d’eau du logement.",
  },
  {
    question: "Combien ça coûte ?",
    answer:
      "Le prix dépend de l’appareil, de la pose et de l’entretien : c’est justement l’objet du devis gratuit. Pour comparer, demandez le coût total sur plusieurs années, appareil et consommables compris.",
  },
  {
    question: "Adoucisseur, osmoseur ou filtre : comment choisir ?",
    answer:
      "Cela dépend de ce que vous voulez améliorer (calcaire, eau de boisson, goût) et de votre logement. Le conseiller vous aide à choisir la solution adaptée et vous explique l’installation et l’entretien.",
  },
  {
    question: "Comment sont utilisées mes données ?",
    answer:
      "Uniquement pour traiter votre demande de devis. Votre consentement est valable 12 mois et vous pouvez le retirer à tout moment.",
  },
] as const;

export function Faq() {
  return (
    <section aria-labelledby="faq-titre" className="mx-auto w-full max-w-[640px] px-4 pb-10 min-[700px]:max-w-[820px]">
      <h2 id="faq-titre" className="text-center text-[1.6rem] font-extrabold tracking-[-0.02em] text-brand-deep">
        Questions fréquentes
      </h2>
      <div className="mt-5 grid gap-3">
        {FAQ.map((item) => (
          <details key={item.question} className="group rounded-[18px] border border-brand-muted/70 bg-white px-5 py-4 open:bg-brand-soft/40">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[1.05rem] font-semibold text-brand-deep">
              {item.question}
              <span aria-hidden className="text-xl text-brand transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-2 text-[0.98rem] leading-relaxed text-zinc-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
