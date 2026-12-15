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
  ASSETS_TRACKING_PAGE_DATA,
  AI_AND_INTELLIGENTS_PAGE_DATA,
  ABOUT_US_PAGE_DATA,
} from "./data/solutionPagesDataSection";
import BrandBuddyHeroSection from "./Solutions/Brand/BrandBuddyHeroSection";
import BrandBuddyWorkflowSection from "./Solutions/Brand/BrandBuddyWorkflowSection";
import BrandBuddyValueSection from "./Solutions/Brand/BrandBuddyValueSection";
import AboutUsHeroSection from "./About_Us/About/AboutUsHeroSection";
import AboutOverviewSection from "./About_Us/About/AboutOverviewSection";
import AboutExperienceSection from "./About_Us/About/AboutExperienceSection";
import AboutTeamSection from "./About_Us/About/AboutTeamSection";
import CareerSection from "./About_Us/Career/CareerSection";
import WhySalesfusion from "./About_Us/Career/WhySalesfusion";
import OpenPositionsSection from "./About_Us/Career/OpenPositionsSection";
import Contact from "./About_Us/ContactUs/Contact"
import FormSection from "./About_Us/ContactUs/FormSection";
import PartnerHero from "./About_Us/Partners/PartnerHero";
import OurCommitment from "./About_Us/Partners/OurCommitment";
import OnboardingJourneySection from "./About_Us/Partners/OnboardingJourneySection";
import Benefits from "./About_Us/Partners/OnboardingBenefitsSection";
import OnboardingPillarsSection from "./About_Us/Partners/OnboardingPillarsSection";
import OnboardingBenefitsSection from "./About_Us/Partners/OnboardingBenefitsSection";

function PageLayout({ children, className = "" }) {
  return (
    <div className={`min-h-screen ${className}`}>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}

function SolutionPageTemplate({
  data,
  featureOverrides = {},
  advantageOverrides = {},
  capabilityOverrides = {},
}) {
  return (
    <PageLayout>
      <SalesTeamHeroSection {...data.hero} />
      <SalesCoreFunctionalitySection
        {...data.coreFunctionality}
        featureOverrides={featureOverrides}
      />
      <ContentCapabilitiesSection
        {...data.contentCapabilities}
        capabilityOverrides={capabilityOverrides}
      />
      <CoreAdvantagesSection
        {...data.coreAdvantages}
        advantageOverrides={advantageOverrides}
      />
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
    advantageOverrides: {},
    capabilityOverrides: {},
  },
  "/retail-partner-app": {
    data: RETAIL_PARTNER_PAGE_DATA,
    featureOverrides: {
      "Secondary Order Capture": {
        description:
          "Capture distributor and retail orders faster with real-time stock checks, scheme eligibility, and instant invoice sync.",
      },
    },
    advantageOverrides: {},
    capabilityOverrides: {},
  },
  "/rural-distribution-management": {
    data: RURAL_DEVELOPMENT_PAGE_DATA,
    featureOverrides: {},
    advantageOverrides: {},
    capabilityOverrides: {},
  },
  "/asset-tracking-system": {
    data: ASSETS_TRACKING_PAGE_DATA,
    featureOverrides: {},
    advantageOverrides: {},
    capabilityOverrides: {},
  },
  "/ai-and-data-intelligence": {
    data: AI_AND_INTELLIGENTS_PAGE_DATA,
    featureOverrides: {},
    advantageOverrides: {},
    capabilityOverrides: {},
  },
};

function normalizePathname(rawPathname) {
  if (!rawPathname || rawPathname === "/") {
    return "/";
  }
  const trimmed = rawPathname.endsWith("/")
    ? rawPathname.slice(0, -1)
    : rawPathname;
  return trimmed.toLowerCase();
}

export default function App() {
  const pathname = normalizePathname(window.location.pathname);
  const solutionConfig = SOLUTION_ROUTES[pathname];

  if (solutionConfig) {
    return (
      <SolutionPageTemplate
        data={solutionConfig.data}
        featureOverrides={solutionConfig.featureOverrides}
        advantageOverrides={solutionConfig.advantageOverrides}
        capabilityOverrides={solutionConfig.capabilityOverrides}
      />
    );
  }

  if (pathname === "/about-us") {
    return (
      <PageLayout>
        <AboutUsHeroSection {...ABOUT_US_PAGE_DATA.hero} />
        <AboutOverviewSection {...ABOUT_US_PAGE_DATA.overview} />
        <AboutExperienceSection {...ABOUT_US_PAGE_DATA.experience} />
        <AboutTeamSection {...ABOUT_US_PAGE_DATA.team} />
        <RelatedBlogsSection /> 
        <Banner />
      </PageLayout>
    );
  }

  if (pathname === '/partner') {
    return (
      <PageLayout>
        <PartnerHero />
        <OurCommitment />
        <OnboardingJourneySection />
         <OnboardingPillarsSection />
        <OnboardingBenefitsSection />
        <Banner />
      </PageLayout>
    );
  }

  if (pathname === '/contact-us'){
    return (
      <PageLayout>
        <Contact />
        <FormSection />
        <Banner />
      </PageLayout>
    );
  }

  if (pathname=== '/career') {
    return (
      <PageLayout>
        <CareerSection />
        <WhySalesfusion />
        <OpenPositionsSection />
        <Banner />
      </PageLayout>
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
        <BrandBuddyFeaturesSection />
        <BrandBuddyWorkflowSection />
        <EmpowerSection />
        <WhyChooseSection />
        <FaqSection />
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