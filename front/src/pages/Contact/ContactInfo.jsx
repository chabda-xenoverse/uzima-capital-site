const CHANNELS = [
  {
    label: "Investisseurs",
    text:
      "Demandes relatives aux opportunités d'investissement et aux relations avec les partenaires financiers du groupe.",
  },
  {
    label: "Partenariats",
    text:
      "Propositions de collaboration institutionnelle, publique ou privée, en lien avec nos activités de déploiement.",
  },
  {
    label: "Presse",
    text: "Demandes de presse et de communication institutionnelle.",
  },
];

export default function ContactInfo() {
  return (
    <div className="contact-info">
      <p className="contact-info__eyebrow">
        <span className="contact-info__eyebrow-bar" aria-hidden="true" />
        Siège
      </p>

      <h2 className="contact-info__city">Abidjan, Côte d'Ivoire</h2>
      <p className="contact-info__status">Siège en cours d'installation.</p>
      <p className="contact-info__note">
        L'adresse et les coordonnées complètes seront publiées au lancement
        officiel du groupe. En attendant, utilisez le formulaire ci-contre
        pour nous contacter.
      </p>

      <ul className="contact-info__channels">
        {CHANNELS.map((channel) => (
          <li key={channel.label} className="contact-info__channel">
            <span className="contact-info__channel-label">
              {channel.label}
            </span>
            <p className="contact-info__channel-text">{channel.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
