import Navbar from "../components/Navbar";
import SectionFrame from "../components/SectionFrame";
import Footer from "../components/Footer";
import DisclaimerHero from "../components/disclaimer/DisclaimerHero";
import DisclaimerContent from "../components/disclaimer/DisclaimerContent";
import AppDownloadBanner from "../components/disclaimer/AppDownloadBanner";

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-[#036246] selection:text-white">
      <Navbar downloadHref="#your-needs" />

      <DisclaimerHero />
      <DisclaimerContent />

      <AppDownloadBanner
        appStoreUrl="#"
        playStoreUrl="#"
      />

      <SectionFrame
        className="border-b-0"
        innerClassName="bg-[#064e3b]"
        showInnerBorder={false}
      >
        <Footer showTopBadge={false} />
      </SectionFrame>
    </div>
  );
}
