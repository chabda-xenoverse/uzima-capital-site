import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Hero from "./Hero.jsx";
import StatusPhases from "./StatusPhases.jsx";
import Metrics from "./Metrics.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { HOME_CONTENT } from "./content.js";
import "./Home.css";

export default function Home() {
  const lang = useLang();
  const t = HOME_CONTENT[lang];

  return (
    <>
      <Header />
      <main className="home">
        <Hero content={t.hero} />
        <StatusPhases content={t.statusPhases} />
        <Metrics metrics={t.metrics} />
      </main>
      <Footer />
    </>
  );
}
