import { useState } from "react";

const INITIAL_FORM = {
  name: "",
  email: "",
  organisation: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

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

  if (submitted) {
    return (
      <div className="contact-form contact-form--confirmation" role="status">
        <h3 className="contact-form__confirmation-title">
          Message bien reçu
        </h3>
        <p className="contact-form__confirmation-text">
          Merci, {form.name || "cher contact"}. Votre message a été
          enregistré. Le formulaire n'est pas encore relié à une messagerie
          active&nbsp;: en phase de pré-lancement, notre équipe vous
          répondra via les canaux communiqués ultérieurement.
        </p>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => {
            setForm(INITIAL_FORM);
            setSubmitted(false);
          }}
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <label className="contact-form__field">
          <span className="contact-form__label">Nom</span>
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
          <span className="contact-form__label">Email</span>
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
        <span className="contact-form__label">Organisation</span>
        <input
          type="text"
          name="organisation"
          value={form.organisation}
          onChange={handleChange}
          autoComplete="organization"
        />
      </label>

      <label className="contact-form__field">
        <span className="contact-form__label">Message</span>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
        />
      </label>

      <button type="submit" className="btn btn--primary contact-form__submit">
        Envoyer le message
      </button>

      <p className="contact-form__disclaimer">
        Formulaire non relié à une messagerie active — réponse via les
        canaux officiels communiqués au lancement.
      </p>
    </form>
  );
}
