// src/Solutions/CoreAdvantagesSection.jsx
import React from "react";
import {
  Zap,
  SlidersHorizontal,
  ShieldHalf,
  Maximize2,
  Plug,
} from "lucide-react";

const ADVANTAGES = [
  {
    title: "Speed",
    description: "Extremely fast; prototypes can be launched in hours or days.",
    icon: Zap,
    borderColor: "border-blue-100",
    iconWrapper: "bg-blue-50 text-[var(--primary,#3895d3)]",
    dotColor: "bg-[var(--primary,#3895d3)]",
  },
  {
    title: "Flexibility",
    description: "Limited to the platform’s pre-built templates and logic.",
    icon: SlidersHorizontal,
    borderColor: "border-emerald-100",
    iconWrapper: "bg-emerald-50 text-emerald-600",
    dotColor: "bg-emerald-600",
  },
  {
    title: "Security",
    description:
      "Reliability depends on the vendor’s global security standards.",
    icon: ShieldHalf,
    borderColor: "border-purple-100",
    iconWrapper: "bg-purple-50 text-purple-600",
    dotColor: "bg-purple-600",
  },
  {
    title: "Scalability",
    description: "May face performance bottlenecks as user volume grows.",
    icon: Maximize2,
    borderColor: "border-orange-100",
    iconWrapper: "bg-orange-50 text-orange-600",
    dotColor: "bg-orange-600",
  },
  {
    title: "Integration",
    description:
      "Best for standard tools like Slack and Gmail via pre-built connectors.",
    icon: Plug,
    borderColor: "border-amber-100",
    iconWrapper: "bg-amber-50 text-amber-600",
    dotColor: "bg-amber-600",
  },
];

export default function CoreAdvantagesSection({
  eyebrow = "Core Advantages",
  title = "Unlocking Growth Potential",
  subtitle = 'In 2025, businesses must choose between visual "no-code" builders and traditional "custom code" development based on their complexity needs.',
  advantages = ADVANTAGES,
}) {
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
          {advantages.map((item) => {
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

                <h3 className="mb-3 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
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
