import React from "react";
import { Database, Sparkles, MonitorPlay, FilePen } from "lucide-react";

const CONTENT_CAPABILITIES = [
  {
    tag: "Governance",
    title: "Centralized Asset Library",
    description:
      'Provides a single "source of truth" for the latest marketing-approved pitch decks, case studies, and ROI calculators.',
    icon: Database,
  },
  {
    tag: "Intelligence",
    title: "AI-Powered Recommendations",
    description:
      'Systems analyze deal stages and buyer personas to suggest the "next best asset," like technical whitepapers for CTOs.',
    icon: Sparkles,
  },
  {
    tag: "Engagement",
    title: "Interactive Digital Sales Rooms",
    description:
      "Replace static PDFs with trackable web pages (e.g., Qwilr). Track which sections prospects viewed and for how long.",
    icon: MonitorPlay,
  },
  {
    tag: "Efficiency",
    title: "Automated Document Creation",
    description:
      "Using CPQ functionality, reps generate complex, error-free proposals in minutes by pulling data directly from the CRM.",
    icon: FilePen,
  },
];

export default function ContentCapabilitiesSection({
  badge = "Section II",
  title = "Content Management Capabilities",
  subtitle = 'Content is no longer just stored; it is strategically "activated" within the automation platform.',
  capabilities = CONTENT_CAPABILITIES,
}) {
  return (
    <section className="w-full bg-white px-3 py-5 sm:px-6 sm:py-10 md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl sm:px-4">
        {/* Header */}
        <div className="mb-4 sm:mb-8 md:mb-16">
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold tracking-wider text-(--primary,#3895d3) uppercase">
              {badge}
            </span>
            <div className="h-px w-12 bg-blue-200" />
          </div>

          <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h2>

          <p className="max-w-2xl text-xl leading-relaxed text-slate-600">
            {subtitle}
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-8 md:grid-cols-2">
          {capabilities.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="group relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
              >
                <div className="mb-3 flex items-start justify-between sm:mb-6">
                  <div className="rounded-xl bg-blue-50 p-3 text-[#44a5db] transition-colors duration-300 group-hover:bg-[#44a5db] group-hover:text-white">
                    <IconComponent className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase group-hover:text-blue-500">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mb-3 text-xl font-bold text-slate-900 transition-colors group-hover:text-[#44a5db]">
                  {item.title}
                </h3>

                <p className="leading-relaxed text-slate-600">
                  {item.description}
                </p>

                <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-2xl bg-[#44a5db] transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}