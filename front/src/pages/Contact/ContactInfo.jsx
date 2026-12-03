import Reveal from "../../components/Reveal/Reveal.jsx";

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
      <Reveal as="p" variant="up" className="contact-info__eyebrow">
        <span className="contact-info__eyebrow-bar" aria-hidden="true" />
        Siège
      </Reveal>

      <Reveal as="h2" variant="up" delay={80} className="contact-info__city">
        Abidjan, Côte d'Ivoire
      </Reveal>
      <Reveal
        as="p"
        variant="up"
        delay={120}
        className="contact-info__status"
      >
        Siège en cours d'installation.
      </Reveal>
      <Reveal as="p" variant="up" delay={160} className="contact-info__note">
        L'adresse et les coordonnées complètes seront publiées au lancement
        officiel du groupe. En attendant, utilisez le formulaire ci-contre
        pour nous contacter.
      </Reveal>

      <ul className="contact-info__channels">
        {CHANNELS.map((channel, index) => (
          <Reveal
            as="li"
            key={channel.label}
            variant="up"
            delay={index * 90}
            className="contact-info__channel"
          >
            <span className="contact-info__channel-label">
              {channel.label}
            </span>
            <p className="contact-info__channel-text">{channel.text}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
