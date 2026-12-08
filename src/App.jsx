import Navbar from "./Components/Common/Navbar";
import HeroSection from "./Home/HeroSection";
import TrustedSection from "./Home/TrustedSection";
import SolutionsGridSection from "./Home/SolutionsGridSection";
import WhyChooseUsSection from "./Home/WhyChooseUsSection";
import IndustriesSection from "./Home/IndustriesSection";
import CaseStudySection from "./Home/CaseStudySection";
import RelatedBlogsSection from "./Home/RelatedBlogsSection";
import Banner from "./Components/Common/Banner";
import Footer from "./Components/Common/Footer";
import DistributionHeroSection from "./Solutions/DistributionHeroSection";
import TradePulseSection from "./Solutions/TradePulseSection";
import EmpowerSection from "./Solutions/EmpowerSection";
import BrandBuddyFeaturesSection from "./Solutions/BrandBuddyFeaturesSection";
import WhyChooseSection from "./Solutions/WhyChooseSection";
import FaqSection from "./Solutions/FaqSection";
import OtherServicesSection from "./Components/OtherServicesSection";

export default function App() {
  const isDistributionPage =
    window.location.pathname === "/distributor-operations-platform";

  if (isDistributionPage) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <DistributionHeroSection />
        <TradePulseSection />
        <EmpowerSection />
        <BrandBuddyFeaturesSection />
        <WhyChooseSection />
        <FaqSection />
        <OtherServicesSection />
        <Banner />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <HeroSection />
      <TrustedSection />
      <SolutionsGridSection />
      <WhyChooseUsSection />
      <IndustriesSection />
      <CaseStudySection />
      <RelatedBlogsSection />
      <Banner />
      <Footer />
      
    </div>
  );
}
