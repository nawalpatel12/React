import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

const CATEGORIES = [
 
  {
    label: "Distributor Operations Platform",
    slug: "distributor-operations-platform",
    href: "/article/category/distributor-operations-platform",
  },
  {
    label: "Sales Team Automation",
    slug: "sales-team-automation",
    href: "/article/category/sales-team-automation",
  },
  {
    label: "Retail Partner App",
    slug: "retail-partner-app",
    href: "/article/category/retail-partner-app",
  },
  {
    label: "Rural Distribution Management",
    slug: "rural-distribution-management",
    href: "/article/category/rural-distribution-management",
  },
  {
    label: "Asset Tracking System",
    slug: "asset-tracking-system",
    href: "/article/category/asset-tracking-system",
  },
  {
    label: "AI & Data Intelligence",
    slug: "ai-and-data-intelligence",
    href: "/article/category/ai-and-data-intelligence",
  },
];

const ARTICLES = [
  {
    id: 1,
    category: "ai-and-data-intelligence",
    title:
      "Distributor Management involves planning, monitoring, and optimizing the flow of",
    excerpt:
      "Discover the top challenges facing the distribution industry and effective ways to overcome them using modern technology solutions.",
    image: "/aianddata.webp",
    href: "/article/1",
  },
  {
    id: 2,
    category: "asset-tracking-system",
    title: "Asset Management in a Distributor Management System (DMS)",
    excerpt:
      "In the dynamic landscape of Consumer Packaged Goods (CPG) companies, having a robust DMS is crucial for scaling and efficiency.",
    image: "/assetmanagement.webp",
    href: "/article/2",
  },
  {
    id: 3,
    category: "distributor-operations-platform",
    title: "Complete Guide A Distributor Management System (DMS)",
    excerpt:
      "Explore our comprehensive guide to Distribution Management Systems (DMS), covering features, benefits, and implementation strategies.",
    image: "/distributerplateform.webp",
    href: "/article/3",
  },
  {
    id: 4,
    category: "retail-partner-app",
    title: "Retailer Application in Distributor Management System",
    excerpt:
      "Discover the top challenges facing the distribution industry and effective ways to overcome them using modern technology solutions.",
    image: "/retailerpartnerapp.webp",
    href: "/article/4",
  },
  {
    id: 5,
    category: "rural-distribution-management",
    title: "Rural Distributor Management System (Rural DMS)",
    excerpt:
      "Discover the top challenges facing the distribution industry and effective ways to overcome them using modern technology solutions.",
    image: "/ruralds.webp",
    href: "/article/5",
  },
  {
    id: 6,
    category: "sales-team-automation",
    title: "Sales Force Automation (SFA) in Distributor Management System –",
    excerpt:
      "In the dynamic landscape of Consumer Packaged Goods (CPG) companies, having a robust DMS is crucial for scaling and efficiency.",
    image: "/forceteamautomation2.webp",
    href: "/article/6",
  },
];



export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { category } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setSelectedCategory(category || "all");
  }, [category]);

  const filteredArticles =
    selectedCategory === "all"
      ? ARTICLES
      : ARTICLES.filter((article) => article.category === selectedCategory);

  const handleCategorySelect = (slug) => {
    setSelectedCategory(slug);
    setIsMobileMenuOpen(false);
    navigate(slug === "all" ? "/article" : `/article/category/${slug}`);
  };

  return (
    <div className="container mx-auto py-5 md:flex">
      {/* Sidebar: Categories */}
      <aside className="relative w-full px-3 md:w-72 md:shrink-0">
        <div className="flex items-center justify-between md:justify-start md:gap-5">
          <h2 className="text-xl font-bold text-slate-900">Categories</h2>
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
                  className={`inline-block w-full px-3 py-2 text-start text-sm font-medium transition-colors ${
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

      {/* Main Content: Article Grid */}
      <main className="mt-6 flex-1 md:mt-0">
        <h1 className="mb-4 text-center text-2xl font-bold text-slate-900 sm:mb-8 sm:text-3xl">
          Article
        </h1>

        <div className="grid grid-cols-1 gap-8 px-3 sm:grid-cols-2 sm:px-10 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="relative h-36 w-full bg-gray-100 sm:h-48">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex grow flex-col p-3 sm:p-6">
                <h2 className="mb-3 line-clamp-2 text-lg font-bold leading-snug text-gray-900 sm:line-clamp-none">
                  {article.title}
                </h2>
                <p className="mb-3 line-clamp-3 grow text-sm leading-relaxed text-gray-600 sm:mb-6 sm:line-clamp-none">
                  {article.excerpt}
                </p>
                <Link
                  to={article.href}
                  className="mt-auto inline-block text-sm font-bold text-(--primary,#3895d3) transition-colors hover:text-(--hoverprimary,#2578b5)"
                >
                  Read More
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}