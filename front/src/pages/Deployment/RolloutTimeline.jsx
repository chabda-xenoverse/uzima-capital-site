import Reveal from "../../components/Reveal/Reveal.jsx";

const STEPS = [
  {
    number: "01",
    title: "Structuration du groupe",
    description:
      "Mise en place de la gouvernance, des plateformes légales et financières qui encadrent l'ensemble des activités du groupe.",
    status: "En cours",
    tone: "active",
  },
  {
    number: "02",
    title: "Installation du siège à Abidjan",
    description:
      "Implantation du siège social à Abidjan, Côte d'Ivoire, pilier logistique et institutionnel du groupe en Afrique de l'Ouest.",
    status: "Déploiement progressif",
    tone: "progress",
  },
  {
    number: "03",
    title: "Formation des équipes",
    description:
      "Recrutement et formation des équipes selon les standards d'excellence et de rigueur attendus d'un groupe d'investissement panafricain.",
    status: "En cours",
    tone: "active",
  },
  {
    number: "04",
    title: "Expansion internationale",
    description:
      "Étape suivante de la feuille de route : extension des activités du groupe vers de nouveaux marchés panafricains.",
    status: "À venir",
    tone: "upcoming",
  },
];

export default function RolloutTimeline() {
  return (
    <section className="rollout" aria-labelledby="rollout-title">
      <div className="rollout__inner">
        <Reveal as="h2" variant="up" id="rollout-title" className="rollout__title">
          Quatre étapes d'installation
        </Reveal>

        <ol className="rollout__list">
          {STEPS.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              variant="up"
              delay={index * 110}
              className="rollout__item"
            >
              <div className="rollout__marker-col">
                <span className="rollout__marker">{step.number}</span>
                <span className="rollout__line" aria-hidden="true" />
              </div>

              <div className="rollout__content">
                <span className={"pill pill--" + step.tone}>
                  {step.status}
                </span>
                <h3 className="rollout__step-title">{step.title}</h3>
                <p className="rollout__step-desc">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
