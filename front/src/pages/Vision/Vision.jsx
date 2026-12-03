import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Conviction from "./Conviction.jsx";
import ValuesGrid from "./ValuesGrid.jsx";
import "./Vision.css";

export default function Vision() {
  return (
    <>
      <Header />
      <main className="vision">
        <Conviction />
        <ValuesGrid />
      </main>
      <Footer />
    </>
  );
}
