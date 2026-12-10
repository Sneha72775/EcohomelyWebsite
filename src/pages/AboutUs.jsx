import Navbar from "../components/Navbar.jsx";
import SectionFrame from "../components/SectionFrame.jsx";
import AboutHero, { AboutGallery } from "../components/about/AboutHero.jsx";
import AboutStorySection from "../components/about/AboutStorySection.jsx";
import AboutImpactSection from "../components/about/AboutImpactSection.jsx";
import AboutValuesSection from "../components/about/AboutValuesSection.jsx";
import GotSomeQuestions from "../components/GotSomeQuestions.jsx";
import YourNeedsYourChoiceBanner from "../components/YourNeedsYourChoiceBanner.jsx";
import Footer from "../components/Footer.jsx";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Navbar activeHref="/about" downloadHref="#your-needs" />

      <main>
        <SectionFrame hero>
          <AboutHero />
        </SectionFrame>
        <SectionFrame>
          <AboutGallery />
        </SectionFrame>
        <SectionFrame>
          <AboutStorySection />
        </SectionFrame>
        <SectionFrame>
          <AboutImpactSection />
        </SectionFrame>
        <SectionFrame>
          <AboutValuesSection />
        </SectionFrame>
        <SectionFrame>
          <GotSomeQuestions />
        </SectionFrame>
        <SectionFrame>
          <YourNeedsYourChoiceBanner flush />
        </SectionFrame>
      </main>

      <Footer showTopBadge={false} className="mt-8 lg:mt-12" />
    </div>
  );
}
