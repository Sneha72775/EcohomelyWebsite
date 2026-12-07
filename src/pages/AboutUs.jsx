import Navbar from "../components/Navbar.jsx";
import SectionFrame from "../components/SectionFrame.jsx";
import AboutHero from "../components/about/AboutHero.jsx";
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
        <SectionFrame>
          <AboutHero />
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
          <YourNeedsYourChoiceBanner />
        </SectionFrame>
      </main>

      <SectionFrame
        className="border-b-0"
        innerClassName="bg-[#036246]"
        showInnerBorder={false}
      >
        <Footer showTopBadge={false} />
      </SectionFrame>
    </div>
  );
}
