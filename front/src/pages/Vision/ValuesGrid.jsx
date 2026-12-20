import Reveal from "../../components/Reveal/Reveal.jsx";

export default function ValuesGrid({ content }) {
  return (
    <section className="values" aria-labelledby="values-title">
      <div className="values__inner">
        <Reveal as="h2" id="values-title" variant="up" className="values__title">
          {content.title}
        </Reveal>

        <ol className="values__grid">
          {content.items.map((value, index) => (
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
