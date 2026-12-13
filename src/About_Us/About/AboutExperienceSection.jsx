// src/About/AboutExperienceSection.jsx
import { Store, MapPinned, Database, TrendingUp } from "lucide-react";

const DEFAULT_STATS = [
  {
    value: "100K",
    label: "Retail Outlets Covered",
    icon: Store,
  },
  {
    value: "55K+",
    label: "Towns & Cities Reached",
    icon: MapPinned,
  },
  {
    value: "₹26,471 Cr",
    label: "Brand Sales Revenue Managed",
    icon: Database,
  },
  {
    value: "726K+",
    label: "Daily Transactions Processed",
    icon: TrendingUp,
  },
];

export default function AboutExperienceSection({
  title = "More than 15 Years of Experience",
  subtitle = "We work with ambitious industry leaders who are driven by success and partner with them to achieve exceptional and measurable outcomes.",
  stats = DEFAULT_STATS,
}) {
  return (
    <section className="w-full bg-white px-3 py-5 sm:px-6 sm:py-10 md:py-20 lg:px-8">
      <div className="mx-auto max-w-285 sm:px-4">
        <h2 className="mb-2 text-center text-2xl font-bold text-slate-900 sm:mb-5 sm:text-3xl md:text-4xl">
          {title}
        </h2>

        <p className="mx-auto mb-8 max-w-2xl text-center leading-5 text-slate-600 sm:leading-7.5">
          {subtitle}
        </p>

        <div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-[#242360] text-white sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            const isLast = index === stats.length - 1;

            return (
              <div
                key={stat.label}
                className={`flex flex-col items-center p-4 sm:items-start sm:p-6 ${
                  !isLast
                    ? "border-b border-blue-300/30 md:border-r md:border-b-0"
                    : ""
                }`}
              >
                <div className="mb-3 rounded-full bg-white p-3 text-[#242360] shadow-sm sm:mb-6 md:p-4">
                  <IconComponent
                    className="h-5 w-5 sm:h-7 sm:w-7"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mb-2 text-xl font-bold tracking-tight md:text-3xl">
                  {stat.value}
                </h3>

                <p className="text-center leading-snug font-medium opacity-90 sm:text-start">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}