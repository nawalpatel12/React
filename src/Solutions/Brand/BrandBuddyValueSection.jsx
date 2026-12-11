// src/Solutions/BrandBuddyValueSection.jsx
import React from "react";
import { Target, Zap, ChartColumn, ShieldCheck } from "lucide-react";

const DEFAULT_CARDS = [
  {
    eyebrow: "The All-in-One Ecosystem",
    title: "What BrandBuddy Does",
    icon: Target,
    iconBgClass: "bg-blue-600",
    points: [
      "Unified platform to manage promoters, tasks, and inventory in one place.",
      "Real-time visibility into product movement at the individual retailer level.",
      "Complete oversight for brand managers to optimize in-store performance.",
    ],
  },
  {
    eyebrow: "Seamless Field Execution",
    title: "How It Works",
    icon: Zap,
    iconBgClass: "bg-indigo-600",
    points: [
      "Intuitive interface designed for rapid daily tracking and reporting.",
      "Verified check-ins via geo-fencing and live photographic proof of work.",
      "Enterprise-grade infrastructure that scales from 10 to 10,000+ stores.",
    ],
  },
  {
    eyebrow: "The Competitive Edge",
    title: "Why It Wins",
    icon: ChartColumn,
    iconBgClass: "bg-blue-700",
    points: [
      "Ensures 100% retail compliance and high-performing field execution.",
      "Turns raw data into actionable insights for immediate store-level impact.",
      "Provides leadership teams with total confidence and control at scale.",
    ],
  },
];

export default function BrandBuddyValueSection({
  eyebrow = "Efficiency Redefined",
  headingPrefix = "Drive Retail Excellence with",
  highlightText = "Precision",
  subtitle = "BrandBuddy provides the tools you need to bridge the gap between brand strategy and store-level execution.",
  cards = DEFAULT_CARDS,
}) {
  return (
    <section className="bg-[#fcfdff] py-5 sm:py-10 md:py-24">
      <div className="container mx-auto px-3 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-20">
          <h2 className="mb-1.5 font-bold tracking-wider text-(--primary,#3895d3) uppercase sm:mb-3">
            {eyebrow}
          </h2>
          <h1 className="mb-2 text-3xl font-extrabold text-slate-900 sm:mb-4 sm:text-4xl lg:text-5xl">
            {headingPrefix}{" "}
            <span className="text-(--primary,#3895d3)">{highlightText}</span>
          </h1>
          <p className="text-slate-600">{subtitle}</p>
        </div>

        {/* 3-Column Feature Cards */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {cards.map((card) => {
            const IconComponent = card.icon;

            return (
              <div
                key={card.title}
                className="group relative rounded-xl border border-slate-100 bg-white p-3 pt-6 shadow-xl shadow-slate-200/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 sm:rounded-3xl sm:p-8 sm:pt-12"
              >
                {/* Floating Top Icon */}
                <div
                  className={`absolute -top-6 left-8 flex h-10 w-10 items-center justify-center rounded-2xl shadow-lg transition-transform duration-300 group-hover:rotate-6 sm:h-14 sm:w-14 ${card.iconBgClass}`}
                >
                  <IconComponent
                    className="h-6 w-6 text-white"
                    aria-hidden="true"
                  />
                </div>

                {/* Card Header */}
                <div className="mb-3 sm:mb-6">
                  <span className="text-xs font-bold tracking-widest text-(--primary,#3895d3) uppercase">
                    {card.eyebrow}
                  </span>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    {card.title}
                  </h2>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2 sm:space-y-4">
                  {card.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-1.5 sm:gap-3"
                    >
                      <div className="mt-1.5 min-w-4.5">
                        <ShieldCheck
                          className="h-4.5 w-4.5 text-(--primary,#3895d3)"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-[15px] leading-relaxed text-slate-600">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>

               
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}