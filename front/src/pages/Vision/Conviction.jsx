import Reveal from "../../components/Reveal/Reveal.jsx";

export default function Conviction() {
  return (
    <section className="conviction" aria-labelledby="conviction-title">
      <div className="conviction__inner">
        <Reveal as="p" variant="up" className="conviction__eyebrow">
          <span className="conviction__eyebrow-bar" aria-hidden="true" />
          Vision
        </Reveal>

        <div className="conviction__grid">
          <Reveal
            as="h1"
            id="conviction-title"
            variant="up"
            delay={80}
            className="conviction__title"
          >
            Le prochain siècle économique de l'Afrique se construira avec du
            capital stratégique, patient et structurant.
          </Reveal>

          <div className="conviction__body">
            <Reveal as="p" variant="up" delay={160} className="conviction__label">
              Notre conviction
            </Reveal>

            <Reveal as="p" variant="up" delay={240}>
              L'Afrique ne manque pas d'opportunités : elle manque d'un
              capital capable de les porter dans la durée. Trop
              d'investissements restent court-termistes, déconnectés des
              réalités locales ou concentrés sur quelques places financières,
              alors que la transformation du continent exige des engagements
              patients, ancrés dans les filières et les territoires qui
              portent réellement la croissance.
            </Reveal>

            <Reveal as="p" variant="up" delay={320}>
              Uzima Capital Holdings existe pour être l'un des architectes de
              ce capital. Nous structurons des activités stratégiques,
              déployons des moyens de long terme et bâtissons des
              infrastructures économiques pensées pour durer — avec une
              ambition panafricaine et l'exigence d'un groupe institutionnel.
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
