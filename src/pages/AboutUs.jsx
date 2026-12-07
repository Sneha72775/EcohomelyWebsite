import Navbar from "../components/Navbar.jsx";
import AboutHero from "../components/about/AboutHero.jsx";
import AboutStorySection from "../components/about/AboutStorySection.jsx";
import AboutImpactSection from "../components/about/AboutImpactSection.jsx";
import AboutValuesSection from "../components/about/AboutValuesSection.jsx";
import GotSomeQuestions from "../components/GotSomeQuestions.jsx";
import YourNeedsYourChoiceBanner from "../components/YourNeedsYourChoiceBanner.jsx";
import Footer from "../components/Footer.jsx";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar activeHref="/about" downloadHref="#your-needs" />

      <main>
        <AboutHero />
        <AboutStorySection />
        <AboutImpactSection />
        <AboutValuesSection />
        <GotSomeQuestions />
        <YourNeedsYourChoiceBanner />
      </main>

   <Footer showTopBadge={false} />
       </div>
  );
}
