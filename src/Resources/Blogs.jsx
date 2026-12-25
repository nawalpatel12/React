import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  ARTICLE_SECTIONS,
  ARTICLE_SALES_PAGE,
  ARTICLE_RETAIL_PAGE,
  ARTICLE_RURAL_PAGE,
  ASSET_TRACKING_SECTIONS,
  AI_INTELLIGENCE_SECTIONS,
  CPG_REASONS,
} from '../data/solutionPagesDataSection'

const CATEGORIES = [
  { slug: "distributor-operations-platform", label: "Distributor Operations Platform", contentKey: "distribution" },
  { slug: "sales-team-automation", label: "Sales Team Automation", contentKey: "sales-automation" },
  { slug: "retail-partner-app", label: "Retail Partner App", contentKey: "retail-partner" },
  { slug: "rural-distribution-management", label: "Rural Distribution Management", contentKey: "rural-distribution" },
  { slug: "asset-tracking-system", label: "Asset Tracking System", contentKey: "asset-tracking" },
  { slug: "ai-and-data-intelligence", label: "AI & Data Intelligence", contentKey: "ai-intelligence" },
];


const Distribution = ({
  initialCategory = "distribution",
  onCategoryChange,
  heroImage,
  articleTitle,
  articleSections,
  articleReasons = [],
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    const matchingCategory = CATEGORIES.find(
      (category) => category.contentKey === initialCategory
    );
    setSelectedCategory(matchingCategory?.slug || CATEGORIES[0].slug);
  }, [initialCategory]);

  const CATEGORY_CONTENT = {
    distribution: {
      title: "Complete Guide A Distributor Management System (DMS)",
      image: "/distributerplateform.webp",
      sections: ARTICLE_SECTIONS,
      reasons: CPG_REASONS,
    },
    "sales-automation": {
      title: "Sales Force Automation in a Distributor Management System",
      image: "/forceteamautomation2.webp",
      sections: ARTICLE_SALES_PAGE,
      reasons: [],
    },
    "retail-partner": {
      title: "Retailer Application in a Distributor Management System",
      image: "/retailerpartnerapp.webp",
      sections: ARTICLE_RETAIL_PAGE,
      reasons: [],
    },
    "rural-distribution": {
      title: "Rural Distributor Management System",
      image: "/ruralds.webp",
      sections: ARTICLE_RURAL_PAGE,
      reasons: [],
    },
    "asset-tracking": {
      title: "Asset Management in a Distributor Management System",
      image: "/assetmanagement.webp",
      sections: ASSET_TRACKING_SECTIONS,
      reasons: [],
    },
    "ai-intelligence": {
      title: "Distributor Management involves planning, monitoring, and optimizing the flow of",
      image: "/aianddata.webp",
      sections: AI_INTELLIGENCE_SECTIONS,
      reasons: [],
    },
  };

  const selectedContentKey =
    CATEGORIES.find((category) => category.slug === selectedCategory)?.contentKey ||
    "distribution";
  const categoryContent = CATEGORY_CONTENT[selectedContentKey];
  const displayTitle = articleTitle || categoryContent.title;
  const displaySections = articleSections || categoryContent.sections;
  const displayReasons = articleReasons.length > 0 ? articleReasons : categoryContent.reasons;
  const displayImage = heroImage || categoryContent.image;
  const firstSectionDescription =
    displaySections.find((section) => section.description)?.description;

  const handleCategorySelect = (slug) => {
    const matchingCategory = CATEGORIES.find((category) => category.slug === slug);
    setSelectedCategory(matchingCategory?.slug || CATEGORIES[0].slug);
    setIsMobileMenuOpen(false);
    if (onCategoryChange) {
      onCategoryChange(matchingCategory?.contentKey || "distribution");
    }
  };

  return (
    <div className="container mx-auto py-5 sm:px-6 md:flex md:gap-5">
      <aside className="relative w-full px-3 md:w-72 md:shrink-0">
        <div className="flex items-center justify-between md:justify-start md:gap-5">
          <h2 className="text-3xl font-bold text-slate-900">Categories</h2>
          <button
            type="button"
            aria-label="Toggle categories"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="rounded p-1.5 text-slate-700 hover:bg-slate-100 md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        <nav
          aria-label="Article categories"
          className={`${
            isMobileMenuOpen ? "block" : "hidden"
          } absolute right-3 left-3 z-40 mt-2 rounded-md border border-amber-50 bg-white shadow-md md:relative md:inset-auto md:mt-4 md:block md:shadow-none`}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.slug;
            return (
              <div key={cat.slug} className="my-1.5">
                <button
                  type="button"
                  onClick={() => handleCategorySelect(cat.slug)}
                  className={`inline-block w-full cursor-pointer px-3 py-2 text-start text-md font-medium transition-colors ${
                    isActive
                      ? "bg-(--primary,#3895d3) text-white"
                      : "text-black hover:bg-(--primary,#3895d3) hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              </div>
            );
          })}
        </nav>
      </aside>

      <main className="mt-10 flex-1 px-0 sm:px-5 md:mt-4">
        <article className="text-slate-700">
          <h1 className="mb-2 text-start text-2xl font-bold text-slate-900 sm:mb-6 sm:text-3xl">
            {displayTitle}
          </h1>

          {displayImage && (
            <div className="mb-6 h-48 w-full object-cover overflow-hidden rounded-xl bg-gray-100 sm:h-75">
              <img
                src={displayImage}
                alt={displayTitle}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-fill"
              />
            </div>
          )}

          {firstSectionDescription && (
            <div className="mb-8 space-y-4 leading-relaxed">
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {firstSectionDescription}
              </p>
            </div>
          )}

          {/* Bullet Sections */}
          <div className="mt-8 space-y-6">
            {displaySections.map((section) => (
              <section key={section.heading}>
                <h2 className="py-2 text-lg font-bold text-slate-900 sm:text-xl">
                  {section.heading}
                </h2>
                <ul className="ml-5 list-disc space-y-1.5 text-sm text-slate-700 sm:text-base">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* 5 Reasons CPG Companies Need a DMS */}

          <div className=" mt-8 space-y-6">
            {displayReasons.map((reason) => (
              <section key={reason.title}>
                <h3 className="py-2 text-base font-bold text-slate-900 sm:text-lg">
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-900 sm:text-base">
                  {reason.description}
                </p>
              </section>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
};

export default Distribution;
