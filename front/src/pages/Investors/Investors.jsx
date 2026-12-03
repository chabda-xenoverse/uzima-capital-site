import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import InvestorPitch from "./InvestorPitch.jsx";
import "./Investors.css";

export default function Investors() {
  return (
    <>
      <Header />
      <main className="investors">
        <InvestorPitch />
      </main>
      <Footer />
    </>
  );
}
