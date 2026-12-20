import Reveal from "../../components/Reveal/Reveal.jsx";

export default function ContactInfo({ content }) {
  return (
    <div className="contact-info">
      <Reveal as="p" variant="up" className="contact-info__eyebrow">
        <span className="contact-info__eyebrow-bar" aria-hidden="true" />
        {content.eyebrow}
      </Reveal>

      <Reveal as="h2" variant="up" delay={80} className="contact-info__city">
        {content.city}
      </Reveal>
      <Reveal
        as="p"
        variant="up"
        delay={120}
        className="contact-info__status"
      >
        {content.status}
      </Reveal>
      <Reveal as="p" variant="up" delay={160} className="contact-info__note">
        {content.note}
      </Reveal>

      <ul className="contact-info__channels">
        {content.channels.map((channel, index) => (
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
