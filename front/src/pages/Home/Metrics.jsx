import Reveal from "../../components/Reveal/Reveal.jsx";

export default function Metrics({ metrics }) {
  return (
    <section className="metrics" aria-label="Chiffres clés">
      <div className="metrics__inner">
        {metrics.map((metric, index) => (
          <Reveal
            as="div"
            key={metric.label}
            variant="up"
            delay={index * 90}
            className="metrics__item"
          >
            <p className="metrics__value">{metric.value}</p>
            <span className="metrics__rule" aria-hidden="true" />
            <p className="metrics__label">{metric.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
