import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import InvestorPitch from "./InvestorPitch.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { INVESTORS_CONTENT } from "./content.js";
import "./Investors.css";

export default function Investors() {
  const lang = useLang();
  const t = INVESTORS_CONTENT[lang];

  return (
    <>
      <Header />
      <main className="investors">
        <InvestorPitch content={t.pitch} />
      </main>
      <Footer />
    </>
  );
}
