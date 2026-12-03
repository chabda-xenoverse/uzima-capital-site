import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import PresenceIntro from "./PresenceIntro.jsx";
import LocationGrid from "./LocationGrid.jsx";
import "./Presence.css";

export default function Presence() {
  return (
    <>
      <Header />
      <main className="presence">
        <PresenceIntro />
        <LocationGrid />
      </main>
      <Footer />
    </>
  );
}
