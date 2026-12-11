// src/App.jsx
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
import DistributionHeroSection from "./Solutions/Distribution/DistributionHeroSection";
import TradePulseSection from "./Solutions/Distribution/TradePulseSection";
import EmpowerSection from "./Solutions/Distribution/EmpowerSection";
import BrandBuddyFeaturesSection from "./Solutions/Distribution/BrandBuddyFeaturesSection";
import WhyChooseSection from "./Solutions/Distribution/WhyChooseSection";
import FaqSection from "./Solutions/Distribution/FaqSection";
import OtherServicesSection from "./Components/OtherServicesSection";
import ArticlesPage from "./Resources/ArticlesPage";
import SalesTeamHeroSection from "./Solutions/Sales/SalesTeamHeroSection";
import SalesCoreFunctionalitySection from "./Solutions/Sales/SalesCoreFunctionalitySection";
import ContentCapabilitiesSection from "./Solutions/Sales/ContentCapabilitiesSection";
import CoreAdvantagesSection from "./Solutions/Sales/CoreAdvantagesSection";
import {
  SALES_TEAM_PAGE_DATA,
  RETAIL_PARTNER_PAGE_DATA,
  RURAL_DEVELOPMENT_PAGE_DATA,
} from "./data/solutionPagesDataSection";
import BrandBuddyHeroSection from "./Solutions/Brand/BrandBuddyHeroSection";
import BrandBuddyWorkflowSection from "./Solutions/Brand/BrandBuddyWorkflowSection";
import BrandBuddyValueSection from "./Solutions/Brand/BrandBuddyValueSection";

function PageLayout({ children, className = "" }) {
  return (
    <div className={`min-h-screen ${className}`}>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}

function SolutionPageTemplate({ data, featureOverrides = {} }) {
  return (
    <PageLayout>
      <SalesTeamHeroSection {...data.hero} />
      <SalesCoreFunctionalitySection
        {...data.coreFunctionality}
        featureOverrides={featureOverrides}
      />
      <ContentCapabilitiesSection />
      <CoreAdvantagesSection />
      <RelatedBlogsSection />
      <OtherServicesSection />
      <Banner />
    </PageLayout>
  );
}

const SOLUTION_ROUTES = {
  "/sales-team-automation": {
    data: SALES_TEAM_PAGE_DATA,
    featureOverrides: {},
  },
  "/retail-partner-app": {
    data: RETAIL_PARTNER_PAGE_DATA,
    featureOverrides: {
      "Secondary Order Capture": {
        description:
          "Capture distributor and retail orders faster with real-time stock checks, scheme eligibility, and instant invoice sync.",
      },
    },
  },
  "/rural-distribution-management": {
    data: RURAL_DEVELOPMENT_PAGE_DATA,
    featureOverrides: {},
  },
};

export default function App() {
  const pathname = window.location.pathname;
  const solutionConfig = SOLUTION_ROUTES[pathname];

  if (solutionConfig) {
    return (
      <SolutionPageTemplate
        data={solutionConfig.data}
        featureOverrides={solutionConfig.featureOverrides}
      />
    );
  }

  if (pathname === "/article") {
    return (
      <PageLayout>
        <ArticlesPage />
      </PageLayout>
    );
  }

  if (pathname === "/distributor-operations-platform") {
    return (
      <PageLayout>
        <DistributionHeroSection />
        <TradePulseSection />
        <EmpowerSection />
        <BrandBuddyFeaturesSection />
        <WhyChooseSection />
        <FaqSection />
        <OtherServicesSection />
        <Banner />
      </PageLayout>
    );
  }

  if (pathname === "/brand-engagement-suite") {
    return (
      <PageLayout>
        <BrandBuddyHeroSection />
        <BrandBuddyValueSection />
        <BrandBuddyWorkflowSection />
        <Banner />
      </PageLayout>
    );
  }

  return (
    <PageLayout className="bg-slate-950">
      <HeroSection />
      <TrustedSection />
      <SolutionsGridSection />
      <WhyChooseUsSection />
      <IndustriesSection />
      <CaseStudySection />
      <RelatedBlogsSection />
      <Banner />
    </PageLayout>
  );
}