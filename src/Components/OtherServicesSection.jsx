import React from "react";
import { ArrowRight } from "lucide-react";

const OTHER_SERVICES = [
  {
    title: "Sales Team Automation",
    description:
      "Single platform that captures market demand, manages merchandising, journey planning & tracking for salesforce in real time.",
    icon: "/images/team.png",
    href: "/sales-team-automation",
  },
  {
    title: "Retail Partner App",
    description:
      "Discover new RTM (Route-to-market) and directly communicate with your retailers efficiently.",
    icon: "/images/partner.png",
    href: "/retail-partner-app",
  },
  {
    title: "Asset Tracking System",
    description:
      "Tracking & Monitoring of Asset Deployments at Retail outlets and dealers with precision.",
    icon: "/images/asset.png",
    href: "/asset-tracking-system",
  },
  {
    title: "Rural Distribution Management",
    description:
      "Expand your rural sales channels to match the pace of rural economic growth and reach.",
    icon: "/images/rural.png",
    href: "/rural-distribution-management",
  },
  {
    title: "AI & Data Intelligence",
    description:
      "Cutting edge AI to generate actionable insights from your distribution data and trends.",
    icon: "/images/ai.png",
    href: "/aI-and-data-intelligence",
  },
];

export default function OtherServicesSection() {
  return (
    <section className="bg-white px-3 py-5 sm:px-6 sm:py-10 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-5 text-center sm:mb-8 md:mb-16">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            Other Services You{" "}
            <span className="text-(--primary,#3895d3)">
              Might Be Looking For
            </span>
          </h1>
          <div className="mt-2 flex justify-center sm:mt-4">
            <div className="h-1.5 w-24 rounded-full bg-(--primary,#3895d3)" />
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {OTHER_SERVICES.map((service) => (
            <div
              key={service.title}
              className="group relative flex flex-col justify-between h-full rounded-md border border-slate-100 bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-100"
            >
              <div>
                <div className="mb-3 flex gap-2 sm:mb-0 sm:flex-col">
                  {/* Icon Container */}
                  <div className="mb-0 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 sm:mb-6 sm:h-16 sm:w-16 sm:rounded-2xl">
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="h-6 w-6 object-contain sm:h-8 sm:w-8"
                    />
                  </div>

                  {/* Title */}
                  <h2 className="flex items-center text-lg font-bold text-slate-900 transition-colors group-hover:text-(--primary,#3895d3) sm:mb-4">
                    {service.title}
                  </h2>
                </div>

                {/* Description */}
                <p className="mb-3 grow text-sm leading-relaxed text-slate-500 sm:mb-8">
                  {service.description}
                </p>
              </div>

              {/* Action Link */}
              <a
                href={service.href}
                className="group/btn inline-flex items-center gap-2 text-sm font-bold tracking-wider text-(--primary,#3895d3) uppercase"
              >
                <span>Read More</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-2" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}