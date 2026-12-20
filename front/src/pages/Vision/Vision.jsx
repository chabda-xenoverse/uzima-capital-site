import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Conviction from "./Conviction.jsx";
import ValuesGrid from "./ValuesGrid.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { VISION_CONTENT } from "./content.js";
import "./Vision.css";

export default function Vision() {
  const lang = useLang();
  const t = VISION_CONTENT[lang];

  return (
    <>
      <Header />
      <main className="vision">
        <Conviction content={t.conviction} />
        <ValuesGrid content={t.values} />
      </main>
      <Footer />
    </>
  );
}
