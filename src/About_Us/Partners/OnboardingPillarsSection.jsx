import React from "react";
import { Users, GraduationCap, Settings2, ClipboardCheck } from "lucide-react";

const ONBOARDING_PILLARS = [
  {
    title: "People",
    description:
      "Skilled and knowledgeable resources to support onboarding activities and ensure a smooth transition into the Partner Program.",
    icon: Users,
  },
  {
    title: "Training",
    description:
      "Comprehensive training programs to equip Partners with the necessary skills and knowledge to effectively sell and support ALE solutions.",
    icon: GraduationCap,
  },
  {
    title: "Processes",
    description:
      "Well-defined processes and workflows to streamline onboarding activities, ensuring efficiency and consistency.",
    icon: Settings2,
  },
  {
    title: "Tools",
    description:
      "Access to a suite of tools and resources to facilitate onboarding, including documentation, portals, and support systems.",
    icon: ClipboardCheck,
  },
];

export default function OnboardingPillarsSection({
  heading = "The 4 pillars of successful Partner onboarding",
  pillars = ONBOARDING_PILLARS,
}) {
  return (
    <section className="w-full bg-white px-3 py-5 sm:px-6 sm:py-10 md:py-20 lg:px-8">
      <div className="mx-auto max-w-285 sm:px-4">
        {/* Top Banner Heading */}
        <h2 className="bg-(--primary,#3895d3) px-2 py-2 text-center text-lg font-bold text-white sm:py-4 sm:text-xl">
          {heading}
        </h2>

        {/* 4-Column Pillars Container */}
        <div className="grid grid-cols-1 gap-y-6 bg-[#F0F7F7] p-4 sm:grid-cols-2 sm:p-6 md:grid-cols-4 md:p-10">
          {pillars.map((pillar, index) => {
            const IconComponent = pillar.icon;
            const isLast = index === pillars.length - 1;

            return (
              <div
                key={pillar.title}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-2">
                  <IconComponent
                    className="h-9 w-9 text-(--primary,#3895d3)"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mb-2 font-bold text-(--primary,#3895d3)">
                  {pillar.title}
                </h3>

                <div
                  className={`h-full sm:px-4 ${
                    !isLast ? "md:border-r-2 md:border-(--primary,#3895d3)" : ""
                  }`}
                >
                  <p className="leading-tight text-gray-600">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}