import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import ActivitiesIntro from "./ActivitiesIntro.jsx";
import ActivityGrid from "./ActivityGrid.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { ACTIVITIES_CONTENT } from "./content.js";
import "./Activities.css";

export default function Activities() {
  const lang = useLang();
  const t = ACTIVITIES_CONTENT[lang];

  return (
    <>
      <Header />
      <main className="activities">
        <ActivitiesIntro content={t.intro} />
        <ActivityGrid content={t.grid} />
      </main>
      <Footer />
    </>
  );
}
