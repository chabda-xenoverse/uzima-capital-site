import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import ActivitiesIntro from "./ActivitiesIntro.jsx";
import ActivityGrid from "./ActivityGrid.jsx";
import "./Activities.css";

export default function Activities() {
  return (
    <>
      <Header />
      <main className="activities">
        <ActivitiesIntro />
        <ActivityGrid />
      </main>
      <Footer />
    </>
  );
}
