import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import DeploymentIntro from "./DeploymentIntro.jsx";
import RolloutTimeline from "./RolloutTimeline.jsx";
import InstallationNote from "./InstallationNote.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { DEPLOYMENT_CONTENT } from "./content.js";
import "./Deployment.css";

export default function Deployment() {
  const lang = useLang();
  const t = DEPLOYMENT_CONTENT[lang];

  return (
    <>
      <Header />
      <main className="deployment">
        <DeploymentIntro content={t.intro} />
        <RolloutTimeline content={t.rollout} />
        <InstallationNote content={t.installNote} />
      </main>
      <Footer />
    </>
  );
}
