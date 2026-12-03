import Reveal from "../../components/Reveal/Reveal.jsx";

const LOCATIONS = [
  {
    id: "siege",
    kicker: "Siège du groupe",
    place: "Abidjan, Côte d'Ivoire",
    status: "En cours d'installation",
    description:
      "Le siège du groupe prend forme à Abidjan, carrefour économique de l'Afrique de l'Ouest. Il accueillera la direction générale et les équipes qui pilotent le déploiement panafricain.",
    featured: true,
  },
  {
    id: "afrique",
    kicker: "Afrique",
    place: "54 économies",
    status: "Déploiement progressif",
    description:
      "Une présence pensée pour couvrir l'ensemble du continent, avec un déploiement progressif guidé par les priorités stratégiques du groupe et les opportunités propres à chaque marché.",
    featured: false,
  },
  {
    id: "international",
    kicker: "International",
    place: "Marchés mondiaux majeurs",
    status: "Réseau en expansion",
    description:
      "Un ancrage dans les principales places financières mondiales, pour mobiliser un réseau d'investisseurs et de partenaires institutionnels au service de l'ambition africaine.",
    featured: false,
  },
];

export default function LocationGrid() {
  return (
    <section className="location-grid" aria-label="Implantations">
      <div className="location-grid__inner">
        {LOCATIONS.map((location, index) => (
          <Reveal
            as="div"
            key={location.id}
            variant="up"
            delay={index * 90}
          >
            <article
              className={
                "location-card" +
                (location.featured ? " location-card--featured" : "")
              }
            >
              <p className="location-card__kicker">{location.kicker}</p>
              <h2 className="location-card__place">{location.place}</h2>
              <span
                className={
                  "location-card__status" +
                  (location.featured ? " location-card__status--accent" : "")
                }
              >
                {location.status}
              </span>
              <p className="location-card__description">
                {location.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal as="p" variant="fade" className="location-grid__note">
        Une carte interactive du continent est envisagée pour une prochaine
        version de ce site.
      </Reveal>
    </section>
  );
}
