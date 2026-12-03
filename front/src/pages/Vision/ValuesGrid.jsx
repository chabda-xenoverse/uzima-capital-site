import Reveal from "../../components/Reveal/Reveal.jsx";

const VALUES = [
  {
    index: "01",
    name: "Excellence",
    text:
      "Une exigence institutionnelle appliquée à chaque décision, chaque partenariat et chaque étape de déploiement, sans compromis sur la rigueur.",
  },
  {
    index: "02",
    name: "Innovation",
    text:
      "Des structures de capital et des modèles de déploiement conçus pour les réalités africaines, plutôt que des solutions importées sans adaptation.",
  },
  {
    index: "03",
    name: "Impact",
    text:
      "Un capital mesuré par les infrastructures qu'il laisse derrière lui : filières renforcées, emplois créés, territoires transformés durablement.",
  },
];

export default function ValuesGrid() {
  return (
    <section className="values" aria-labelledby="values-title">
      <div className="values__inner">
        <Reveal as="h2" id="values-title" variant="up" className="values__title">
          Les valeurs qui structurent notre action
        </Reveal>

        <ol className="values__grid">
          {VALUES.map((value, index) => (
            <Reveal
              as="li"
              key={value.name}
              variant="up"
              delay={index * 90}
              className="values__card"
            >
              <span className="values__index">{value.index}</span>
              <span className="values__name">{value.name}</span>
              <p className="values__text">{value.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
