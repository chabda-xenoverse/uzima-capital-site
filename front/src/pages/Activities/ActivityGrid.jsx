import Reveal from "../../components/Reveal/Reveal.jsx";

export default function ActivityGrid({ content }) {
  return (
    <section className="activity-grid-section" aria-label={content.ariaLabel}>
      <ul className="activity-grid">
        {content.activities.map((activity, index) => (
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
