import React from "react";

const DEFAULT_STEPS = [
  {
    title: "Leave Application and Attendance Regularization",
    description:
      "Promoters submit leave requests or correction applications via the mobile app. Managers review, approve, or reject these with comments. The system maintains a digital log for every action, ensuring transparency and traceability in attendance adjustments.",
  },
  {
    title: "Store Assignment and Routing Optimization",
    description:
      "Each promoter is mapped to specific stores and areas to avoid overlap. The system ensures precise coverage, optimal routing, and workload balancing for field teams, significantly improving daily operational efficiency and reducing travel overhead.",
  },
  {
    title: "Product Entry and Lifecycle Management",
    description:
      "Products are imported through structured data files or entered manually, then activated or deactivated at the store level. The system supports hierarchical structuring at brand and SKU levels to ensure clean categorization and controlled visibility.",
  },
  {
    title: "Regional and Territory Performance Monitoring",
    description:
      "Live sales, store visits, and activity data are tracked to assess regional efficiency. Dashboards allow managers to identify high-performing territories and growth opportunities in real-time, backed by granular field data.",
  },
  {
    title: "Real-time Task & Compliance Auditing",
    description:
      "Assign specific tasks like shelf-stocking or banner placement. Promoters upload photographic proof which is time-stamped and geo-tagged, allowing for immediate compliance auditing from the central dashboard.",
  },
  {
    title: "Leave Application and Attendance Regularization",
    description:
      "Promoters submit leave requests or correction applications via the mobile app. Managers review, approve, or reject these with comments. The system maintains a digital log for every action, ensuring transparency and traceability in attendance adjustments.",
  },
  {
    title: "Store Assignment and Routing Optimization",
    description:
      "Each promoter is mapped to specific stores and areas to avoid overlap. The system ensures precise coverage, optimal routing, and workload balancing for field teams, significantly improving daily operational efficiency and reducing travel overhead.",
  },
  {
    title: "Product Entry and Lifecycle Management",
    description:
      "Products are imported through structured data files or entered manually, then activated or deactivated at the store level. The system supports hierarchical structuring at brand and SKU levels to ensure clean categorization and controlled visibility.",
  },
  {
    title: "Regional and Territory Performance Monitoring",
    description:
      "Live sales, store visits, and activity data are tracked to assess regional efficiency. Dashboards allow managers to identify high-performing territories and growth opportunities in real-time, backed by granular field data.",
  },
  {
    title: "Real-time Task & Compliance Auditing",
    description:
      "Assign specific tasks like shelf-stocking or banner placement. Promoters upload photographic proof which is time-stamped and geo-tagged, allowing for immediate compliance auditing from the central dashboard.",
  },
];

export default function BrandBuddyWorkflowSection({
  steps = DEFAULT_STEPS,
  scrollHint = "Scroll to explore more features",
  imageSrc = "/images/brandbuddy.jpg",
  imageAlt = "BrandBuddy Dashboard",
  rightHeading = "A Closer Look at How BrandBuddy Works",
  rightDescription = "BrandBuddy is built to streamline every aspect of your on-ground execution. From setting up teams and defining territories to managing sales orders, stock flows, and daily attendance. With a configurable setup coupled with smart automation, the platform ensures process consistency and control at scale.",
}) {
  return (
    <section className="overflow-hidden bg-[#f0f4ff] py-5 sm:py-10 md:py-20 lg:py-28">
      <div className="container mx-auto max-w-7xl px-3 sm:px-6">
        <div className="flex flex-col gap-6 sm:gap-16 lg:flex-row lg:items-start">
          {/* Left Column: Scrollable Numbered Steps */}
          <div className="lg:w-1/2">
            <div className="max-h-100 space-y-4 overflow-y-auto pr-3 [scrollbar:none] [&::-webkit-scrollbar]:hidden sm:space-y-12 sm:pr-6 lg:max-h-175">
              {steps.map((step, index) => {
                const stepNumber = String(index + 1).padStart(2, "0");
                const isLast = index === steps.length - 1;

                return (
                  <div
                    key={`${stepNumber}-${step.title}`}
                    className="group relative pl-12 sm:pl-16"
                  >
                    {/* Vertical Connector Line (hidden on last step) */}
                    {!isLast && (
                      <div className="absolute top-10 left-3.75 h-full w-0.5 bg-blue-100 transition-colors group-hover:bg-(--primary,#3895d3) sm:left-5.5" />
                    )}

                    {/* Number Badge */}
                    <div className="absolute top-0 left-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-100 bg-white text-xs font-bold text-slate-300 shadow-sm transition-all duration-300 group-hover:border-(--primary,#3895d3) group-hover:text-(--primary,#3895d3) sm:h-12 sm:w-12 sm:text-base">
                      {stepNumber}
                    </div>

                    {/* Step Content */}
                    <div>
                      <h2 className="mb-3 text-lg font-bold text-slate-900 transition-colors group-hover:text-(--primary,#3895d3) sm:text-xl">
                        {step.title}
                      </h2>
                      <p className="leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
           
              <p className="absolute mt-4 pl-4 text-sm  text-[#44a5db] sm:mt-6">
                {scrollHint}
              </p>
           
          </div>

          {/* Right Column: Dashboard Preview & Summary */}
          <div className="my-auto lg:w-1/2">
            <div>
              <div className="relative mb-4 sm:mb-10">
                <div className="absolute inset-0 -z-10 rounded-full bg-blue-500/10 blur-3xl" />
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  loading="lazy"
                  width={322}
                  height={157}
                  decoding="async"
                  className="h-auto w-full rounded-xl drop-shadow-xl sm:rounded-2xl sm:drop-shadow-2xl"
                />
              </div>

              <h2 className="mb-3 text-2xl font-extrabold text-(--primary,#3895d3) sm:mb-6 sm:text-3xl">
                {rightHeading}
              </h2>
              <p className="max-w-xl leading-relaxed text-slate-600">
                {rightDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
