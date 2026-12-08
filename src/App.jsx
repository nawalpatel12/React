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

export default function App() {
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
      <DistributionHeroSection />
    </div>
  );
}
