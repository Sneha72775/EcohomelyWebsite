import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import Services from "./pages/Services.jsx";
import InstantServices from "./pages/InstantServices.jsx";
import HowItWorksCustomerPage from "./pages/HowItWorksCustomer.jsx";
import HowItWorksProfessionalsPage from "./pages/HowItWorksProfessional.jsx";
import TrustAndSafetyPage from "./pages/TrustAndSafety.jsx";
import BlogPage from "./pages/Blog.jsx";
import BlogDetailsPage from "./pages/BlogDetails.jsx";
import SupportAndFaqPage from "./pages/SupportAndFaq.jsx";
import ComingSoonPage from "./pages/ComingSoon.jsx";
import LegalPage from "./pages/LegalPage.jsx";
import DisclaimerPage from "./pages/Disclaimer.jsx";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const timer = window.setTimeout(scrollToTarget, 60);
        return () => window.clearTimeout(timer);
      }
      return undefined;
    }

    window.scrollTo({ top: 0, behavior: "auto" });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="page-transition">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/instant-services" element={<InstantServices />} />
        <Route path="/how-it-works-customer" element={<HowItWorksCustomerPage />} />
        <Route path="/professionals" element={<HowItWorksProfessionalsPage />} />
        <Route
          path="/how-it-works/professionals"
          element={<Navigate to="/professionals" replace />}
        />
        <Route path="/trust-safety" element={<TrustAndSafetyPage />} />
        <Route
          path="/trust-and-safety"
          element={<Navigate to="/trust-safety" replace />}
        />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetailsPage />} />
        <Route path="/support" element={<SupportAndFaqPage />} />
        <Route path="/faq" element={<Navigate to="/support" replace />} />
        <Route path="/coming-soon" element={<ComingSoonPage />} />
        <Route path="/legalpage" element={<LegalPage />} />
        <Route path="/disclaimer" element={<DisclaimerPage />} />
        <Route path="/legal" element={<Navigate to="/legalpage" replace />} />
        <Route path="/privacy-policy" element={<Navigate to="/legalpage" replace />} />
        <Route path="/terms-of-service" element={<Navigate to="/legalpage" replace />} />
        <Route
          path="/comingsoon"
          element={<Navigate to="/coming-soon" replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <>
      <ScrollManager />
      <AnimatedRoutes />
    </>
  );
}

export default App;
