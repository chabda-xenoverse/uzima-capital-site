import Reveal from "../../components/Reveal/Reveal.jsx";

const ACTIVITIES = [
  {
    title: "Transaction Advisory",
    description:
      "Nous conseillons entreprises et actionnaires dans leurs opérations de fusions-acquisitions, leurs levées de capitaux et leurs due diligences, avec une exigence d'exécution institutionnelle.",
  },
  {
    title: "Private Equity",
    description:
      "Nous déployons du capital de croissance patient au service des PME et des futurs champions africains, de l'investissement jusqu'à la création de valeur.",
  },
  {
    title: "Commodities Trading",
    description:
      "Nous structurons des flux commerciaux et des corridors d'approvisionnement fiables, au service des échanges entre l'Afrique et ses partenaires économiques.",
  },
  {
    title: "Real Estate Advisory",
    description:
      "Nous conseillons investisseurs et promoteurs sur leurs acquisitions immobilières et la structuration de portefeuilles d'actifs générateurs de valeur.",
  },
];

export default function ActivityGrid() {
  return (
    <section className="activity-grid-section" aria-label="Nos quatre métiers">
      <ul className="activity-grid">
        {ACTIVITIES.map((activity, index) => (
          <Reveal as="li" key={activity.title} variant="up" delay={index * 100}>
            <div className="activity-card">
              <span className="activity-card__number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="activity-card__title">{activity.title}</h2>
              <p className="activity-card__description">{activity.description}</p>
              <span className="activity-card__arrow" aria-hidden="true">
                →
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
