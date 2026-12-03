const PHASES = [
  {
    title: "Structuration du groupe",
    status: "En cours",
    tone: "active",
  },
  {
    title: "Installation du siège à Abidjan",
    status: "Déploiement progressif",
    tone: "progress",
  },
  {
    title: "Formation des équipes",
    status: "En cours",
    tone: "active",
  },
];

export default function StatusPhases() {
  return (
    <section className="status" aria-labelledby="status-title">
      <div className="status__card">
        <div className="status__header">
          <h2 id="status-title" className="status__title">
            Installation et déploiement en cours
          </h2>
          <p className="status__note">
            Siège social en cours d'installation à Abidjan, Côte d'Ivoire.
          </p>
        </div>

        <ol className="status__phases">
          {PHASES.map((phase) => (
            <li key={phase.title} className="status__phase">
              <span
                className={"status__pill status__pill--" + phase.tone}
              >
                {phase.status}
              </span>
              <span className="status__phase-title">{phase.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
