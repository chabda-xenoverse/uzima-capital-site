const METRICS = [
  { value: "54", label: "Économies africaines" },
  { value: "04", label: "Activités stratégiques" },
  { value: "100+", label: "Ans d'ambition" },
  { value: "01", label: "Vision globale" },
];

export default function Metrics() {
  return (
    <section className="metrics" aria-label="Chiffres clés">
      <div className="metrics__inner">
        {METRICS.map((metric) => (
          <div key={metric.label} className="metrics__item">
            <p className="metrics__value">{metric.value}</p>
            <span className="metrics__rule" aria-hidden="true" />
            <p className="metrics__label">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
