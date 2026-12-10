import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import TileSection from "../components/TileSection.jsx";
import Hero from "../components/Hero.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import PopularServices from "../components/PopularServices.jsx";
import WhyEcohomely from "../components/WhyEcohomely.jsx";
import TheEcohomelyApp from "../components/TheEcohomelyApp.jsx";
import ForProfessionals from "../components/ForProfessionals.jsx";
import LaunchingSoon from "../components/LaunchingSoon.jsx";
import WhatOurCustomersSay from "../components/WhatOurCustomersSay.jsx";
import GotSomeQuestions from "../components/GotSomeQuestions.jsx";
import YourNeedsYourChoiceBanner from "../components/YourNeedsYourChoiceBanner.jsx";
import ContactUs from "../components/ContactUs.jsx";
import Footer from "../components/Footer.jsx";
import OpenAppPopup from "../components/Popup_Customer.jsx";

export default function Home() {
  const [appPopup, setAppPopup] = useState(null);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Navbar activeHref="/" downloadHref="#download-app" />

      <main>
        <Hero onDownloadClick={() => setAppPopup("Customer")} />
        <HowItWorks />
        <PopularServices />
        <TileSection>
          <WhyEcohomely />
        </TileSection>
        <TileSection>
          <TheEcohomelyApp />
        </TileSection>
        <TileSection>
          <ForProfessionals />
        </TileSection>
        <TileSection>
          <LaunchingSoon />
        </TileSection>
        <TileSection>
          <WhatOurCustomersSay />
        </TileSection>
        <TileSection>
          <GotSomeQuestions />
        </TileSection>
        <TileSection>
          <YourNeedsYourChoiceBanner flush />
        </TileSection>
        <TileSection>
          <ContactUs />
        </TileSection>
      </main>

      <Footer />

      <OpenAppPopup
        open={Boolean(appPopup)}
        audience={appPopup ?? "Customer"}
        onClose={() => setAppPopup(null)}
      />
    </div>
  );
}
