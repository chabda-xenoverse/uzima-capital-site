import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import PresenceIntro from "./PresenceIntro.jsx";
import LocationGrid from "./LocationGrid.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { PRESENCE_CONTENT } from "./content.js";
import "./Presence.css";

export default function Presence() {
  const lang = useLang();
  const t = PRESENCE_CONTENT[lang];

  return (
    <>
      <Header />
      <main className="presence">
        <PresenceIntro content={t.intro} />
        <LocationGrid content={t.locationGrid} />
      </main>
      <Footer />
    </>
  );
}
