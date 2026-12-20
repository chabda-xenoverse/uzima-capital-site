import { useEffect, useState } from "react";
import Reveal from "../../components/Reveal/Reveal.jsx";

const INITIAL_FORM = {
  name: "",
  email: "",
  organisation: "",
  message: "",
};

export default function ContactForm({ content }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  // Drives the confirmation panel's entrance animation. It starts false so
  // the panel mounts in its hidden/offset state, then flips to true a frame
  // later so the CSS transition actually plays — the same "mount hidden,
  // then reveal" technique as the scroll-driven <Reveal> component, just
  // state-triggered instead of IntersectionObserver-triggered. Reuses
  // Reveal's own CSS classes (reveal / reveal--scale / is-visible) so the
  // "popup" fades + scales in with the same visual language as the rest of
  // the page's scroll animations.
  const [confirmationVisible, setConfirmationVisible] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  // NOTE (pré-lancement) : il n'y a pas encore de backend ni de service
  // d'envoi d'e-mail branché sur ce formulaire. On se contente d'empêcher
  // le rechargement de page et d'afficher un état de confirmation local
  // pour valider l'expérience utilisateur. Aucune donnée n'est envoyée
  // à un serveur ou une API externe. À brancher sur un vrai service
  // (API interne, Formspree, etc.) avant la mise en production.
  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  useEffect(() => {
    if (!submitted) {
      setConfirmationVisible(false);
      return undefined;
    }
    const frame = requestAnimationFrame(() => setConfirmationVisible(true));
    return () => cancelAnimationFrame(frame);
  }, [submitted]);

  if (submitted) {
    const greetingName = form.name || content.confirmation.fallbackName;
    const greeting = content.confirmation.greeting.replace(
      "{name}",
      greetingName
    );

    return (
      <div
        className={
          "contact-form contact-form--confirmation reveal reveal--scale" +
          (confirmationVisible ? " is-visible" : "")
        }
        role="status"
      >
        <h3 className="contact-form__confirmation-title">
          {content.confirmation.title}
        </h3>
        <p className="contact-form__confirmation-text">
          {greeting} {content.confirmation.text}
        </p>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => {
            setForm(INITIAL_FORM);
            setSubmitted(false);
          }}
        >
          {content.confirmation.resend}
        </button>
      </div>
    );
  }

  return (
    <Reveal as="form" variant="up" className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <label className="contact-form__field">
          <span className="contact-form__label">{content.fields.name}</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            autoComplete="name"
          />
        </label>

        <label className="contact-form__field">
          <span className="contact-form__label">{content.fields.email}</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
        </label>
      </div>

      <label className="contact-form__field">
        <span className="contact-form__label">
          {content.fields.organisation}
        </span>
        <input
          type="text"
          name="organisation"
          value={form.organisation}
          onChange={handleChange}
          autoComplete="organization"
        />
      </label>

      <label className="contact-form__field">
        <span className="contact-form__label">{content.fields.message}</span>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
        />
      </label>

      <button type="submit" className="btn btn--primary contact-form__submit">
        {content.submit}
      </button>

      <p className="contact-form__disclaimer">{content.disclaimer}</p>
    </Reveal>
  );
}
