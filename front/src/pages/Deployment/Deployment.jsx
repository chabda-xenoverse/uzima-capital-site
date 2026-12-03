import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import DeploymentIntro from "./DeploymentIntro.jsx";
import RolloutTimeline from "./RolloutTimeline.jsx";
import InstallationNote from "./InstallationNote.jsx";
import "./Deployment.css";

export default function Deployment() {
  return (
    <>
      <Header />
      <main className="deployment">
        <DeploymentIntro />
        <RolloutTimeline />
        <InstallationNote />
      </main>
      <Footer />
    </>
  );
}
