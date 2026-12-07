import Navbar from "../components/Navbar.jsx";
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
    <div className="min-h-screen bg-white">
      <Navbar activeHref="/" downloadHref="#download-app" />

      <main>
        <Hero />
        <HowItWorks />
        <PopularServices />
        <WhyEcohomely />
        <TheEcohomelyApp />
        <ForProfessionals />
        <LaunchingSoon />
        <WhatOurCustomersSay />
        <GotSomeQuestions />
        <YourNeedsYourChoiceBanner />
        <ContactUs />
      </main>

      <Footer />
    </div>
  );
}
