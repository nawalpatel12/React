import Navbar from './Components/Navbar';
import HeroSection from './Components/HeroSection';
import TrustedSection from './Components/TrustedSection';
import SolutionsGridSection from './Components/SolutionsGridSection';
import WhyChooseUsSection from './Components/WhyChooseUsSection';
import IndustriesSection from './Components/IndustriesSection';
import CaseStudySection from './Components/CaseStudySection';
import RelatedBlogsSection from './Components/RelatedBlogsSection';
import Banner from './Components/Banner';
import Footer from './Components/Footer';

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
    </div>
  );
}