import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Hero from "./Hero.jsx";
import StatusPhases from "./StatusPhases.jsx";
import Metrics from "./Metrics.jsx";
import "./Home.css";

export default function Home() {
  return (
    <>
      <Header />
      <main className="home">
        <Hero />
        <StatusPhases />
        <Metrics />
      </main>
      <Footer />
    </>
  );
}
