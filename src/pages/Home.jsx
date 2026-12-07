import Navbar from "../components/Navbar.jsx";
import SectionFrame from "../components/SectionFrame.jsx";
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

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Navbar activeHref="/" downloadHref="#download-app" />

      <main>
        <SectionFrame>
          <Hero />
        </SectionFrame>
        <SectionFrame>
          <HowItWorks />
        </SectionFrame>
        <SectionFrame>
          <PopularServices />
        </SectionFrame>
        <SectionFrame>
          <WhyEcohomely />
        </SectionFrame>
        <SectionFrame>
          <TheEcohomelyApp />
        </SectionFrame>
        <SectionFrame>
          <ForProfessionals />
        </SectionFrame>
        <SectionFrame innerClassName="bg-[#F7F8F7]">
          <LaunchingSoon />
        </SectionFrame>
        <SectionFrame>
          <WhatOurCustomersSay />
        </SectionFrame>
        <SectionFrame>
          <GotSomeQuestions />
        </SectionFrame>
        <SectionFrame>
          <YourNeedsYourChoiceBanner />
        </SectionFrame>
        <SectionFrame>
          <ContactUs />
        </SectionFrame>
      </main>

      <SectionFrame
        className="border-b-0"
        innerClassName="bg-[#036246]"
        showInnerBorder={false}
      >
        <Footer />
      </SectionFrame>
    </div>
  );
}
