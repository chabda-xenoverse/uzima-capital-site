import { Routes, Route } from "react-router-dom";
import { LangLayout } from "./i18n/LangContext.jsx";
import Home from "./pages/Home/Home.jsx";
import Vision from "./pages/Vision/Vision.jsx";
import Activities from "./pages/Activities/Activities.jsx";
import Deployment from "./pages/Deployment/Deployment.jsx";
import Presence from "./pages/Presence/Presence.jsx";
import Investors from "./pages/Investors/Investors.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Privacy from "./pages/Privacy/Privacy.jsx";

export default function App() {
  return (
    <Routes>
      {/* Français : à la racine, sans préfixe de langue */}
      <Route path="/" element={<LangLayout />}>
        <Route index element={<Home />} />
        <Route path="vision" element={<Vision />} />
        <Route path="activities" element={<Activities />} />
        <Route path="deployment" element={<Deployment />} />
        <Route path="presence" element={<Presence />} />
        <Route path="investors" element={<Investors />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
      </Route>

      {/* Autres langues : préfixées par leur code (ex: /es/vision) */}
      <Route path="/:lang" element={<LangLayout />}>
        <Route index element={<Home />} />
        <Route path="vision" element={<Vision />} />
        <Route path="activities" element={<Activities />} />
        <Route path="deployment" element={<Deployment />} />
        <Route path="presence" element={<Presence />} />
        <Route path="investors" element={<Investors />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
      </Route>
    </Routes>
  );
}
