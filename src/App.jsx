import Navbar from "./Components/Common/Navbar";
import { DemoRequestProvider } from "./Components/Common/DemoRequestContext";
import HeroSection from "./Home/HeroSection";
import TrustedSection from "./Home/TrustedSection";
import SolutionsGridSection from "./Home/SolutionsGridSection";
import WhyChooseUsSection from "./Home/WhyChooseUsSection";
import IndustriesSection from "./Home/IndustriesSection";
import CaseStudySection from "./Home/CaseStudySection";
import RelatedBlogsSection from "./Components/RelatedBlogsSection";
import SalesRelatedBlogsSection from "./Solutions/Sales/RelatedBlogsSection";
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
import Distribution from "./Resources/Blogs";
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
import OnboardingPillarsSection from "./About_Us/Partners/OnboardingPillarsSection";
import OnboardingBenefitsSection from "./About_Us/Partners/OnboardingBenefitsSection";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";

function PageLayout({ children, className = "" }) {
  return (
    <DemoRequestProvider>
      <div className={`min-h-screen ${className}`}>
        <Navbar />
        {children}
        <Footer />
      </div>
    </DemoRequestProvider>
  );
}

function SolutionPageTemplate({
  data,
  featureOverrides = {},
  advantageOverrides = {},
  capabilityOverrides = {},
  blogOverrides,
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
      {blogOverrides ? (
        <SalesRelatedBlogsSection blogOverrides={blogOverrides} />
      ) : (
        <RelatedBlogsSection />
      )}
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
    blogOverrides: [
      {
        id: 6,
        title:
          "Sales Force Automation (SFA) in Distributor Management System –",
        description:
          "In the dynamic landscape of Consumer Packaged Goods (CPG) companies, having a robust DMS is crucial for scaling and efficiency.",
        image: "/forceteamautomation2.webp",
        link: "/article/6",
      },
    ],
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

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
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
          }
        />

        {Object.entries(SOLUTION_ROUTES).map(([path, config]) => (
          <Route
            key={path}
            path={path}
            element={
              <SolutionPageTemplate
                data={config.data}
                featureOverrides={config.featureOverrides}
                advantageOverrides={config.advantageOverrides}
                capabilityOverrides={config.capabilityOverrides}
                blogOverrides={config.blogOverrides}
                blogOverrides={config.blogOverrides}
              />
            }
          />
        ))}

        <Route
          path="/distributor-operations-platform"
          element={
            <PageLayout>
              <DistributionHeroSection />
              <TradePulseSection />
              <BrandBuddyFeaturesSection />
              <EmpowerSection />
              <WhyChooseSection />
              <FaqSection />
              <OtherServicesSection />
              <Banner />
            </PageLayout>
          }
        />

        <Route
          path="/brand-engagement-suite"
          element={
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
          }
        />

        <Route
          path="/about-us"
          element={
            <PageLayout>
              <AboutUsHeroSection {...ABOUT_US_PAGE_DATA.hero} />
              <AboutOverviewSection {...ABOUT_US_PAGE_DATA.overview} />
              <AboutExperienceSection {...ABOUT_US_PAGE_DATA.experience} />
              <AboutTeamSection {...ABOUT_US_PAGE_DATA.team} />
              <RelatedBlogsSection />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/partner"
          element={
            <PageLayout>
              <PartnerHero />
              <OurCommitment />
              <OnboardingJourneySection />
              <OnboardingPillarsSection />
              <OnboardingBenefitsSection />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/contact-us"
          element={
            <PageLayout>
              <Contact />
              <FormSection />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/career"
          element={
            <PageLayout>
              <CareerSection />
              <WhySalesfusion />
              <OpenPositionsSection />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/article"
          element={
            <PageLayout>
              <ArticlesPage />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/article/category/:category"
          element={
            <PageLayout>
              <ArticlesPage />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/article/1"
          element={
            <PageLayout>
              <Distribution initialCategory="ai-intelligence" />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/article/2"
          element={
            <PageLayout>
              <Distribution initialCategory="asset-tracking" />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/article/3"
          element={
            <PageLayout>
              <Distribution initialCategory="distribution" />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/article/4"
          element={
            <PageLayout>
              <Distribution initialCategory="retail-partner" />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/article/5"
          element={
            <PageLayout>
              <Distribution initialCategory="rural-distribution" />
              <Banner />
            </PageLayout>
          }
        />
        <Route
          path="/article/6"
          element={
            <PageLayout>
              <Distribution initialCategory="sales-automation" />
              <Banner />
            </PageLayout>
          }
        />
        
        <Route
          path="/article/:id"
          element={
            <PageLayout>
              <ArticlesPage />
              <Banner />
            </PageLayout>
          }
        />

        <Route path="/aI-and-data-intelligence" element={<Navigate to="/ai-and-data-intelligence" replace />} />
        <Route path="/book-demo" element={<Navigate to="/contact-us" replace />} />
        <Route path="/privacy-policy" element={<Navigate to="/about-us" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}