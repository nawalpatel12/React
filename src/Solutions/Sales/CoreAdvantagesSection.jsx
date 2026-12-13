// src/Solutions/Sales/CoreAdvantagesSection.jsx
import React from "react";
import {
  DEFAULT_CORE_ADVANTAGES,
  applyFeatureOverrides,
} from "../../data/solutionPagesDataSection";

export default function CoreAdvantagesSection({
  eyebrow = "Core Advantages",
  title = "Unlocking Growth Potential",
  subtitle = "Choose the right automation setup to match team size, workflow complexity, and growth speed.",
  advantages = DEFAULT_CORE_ADVANTAGES,
  advantageOverrides = {},
}) {
  const resolvedAdvantages = applyFeatureOverrides(
    advantages,
    advantageOverrides
  );

  return (
    <section className="w-full bg-slate-50 px-3 py-5 sm:px-6 sm:py-10 md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl sm:px-4">
        {/* Header */}
        <div className="mb-4 text-center sm:mb-16">
          <h2 className="mb-1.5 text-sm font-black tracking-widest text-(--primary,#3895d3) uppercase sm:mb-3">
            {eyebrow}
          </h2>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-slate-600 sm:mt-4">
            {subtitle}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {resolvedAdvantages.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className={`group relative rounded-xl border bg-white p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200/50 sm:rounded-3xl sm:p-8 ${item.borderColor}`}
              >
                <div
                  className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl ${item.iconWrapper}`}
                >
                  <IconComponent className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mb-3 text-lg leading-snug font-bold text-slate-900 sm:text-xl">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}