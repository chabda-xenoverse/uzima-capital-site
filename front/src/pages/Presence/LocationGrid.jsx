import Reveal from "../../components/Reveal/Reveal.jsx";

export default function LocationGrid({ content }) {
  return (
    <section className="location-grid" aria-label={content.ariaLabel}>
      <div className="location-grid__inner">
        {content.locations.map((location, index) => (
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
        {content.note}
      </Reveal>
    </section>
  );
}
