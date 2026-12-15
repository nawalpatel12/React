import React from "react";
import { Timer, Wrench, ShieldCheck, CircleDollarSign } from "lucide-react";

const ONBOARDING_BENEFITS = [
  {
    title: "Speed",
    points: [
      "Partner is trained and accredited quickly",
      "Partner can sell and create pipeline quickly",
      "Partner can install the first project within 3 months",
    ],
    icon: Timer,
  },
  {
    title: "Customisation",
    points: [
      "Program is discussed with each Partner, individually",
      "Program is adapted to each Partner’s potential",
      "Feedback channel is used to improve the program",
    ],
    icon: Wrench,
  },
  {
    title: "Governance",
    points: [
      "Regular onboarding journey follow-up",
      "Available remote assistance",
      "Available on-site support",
    ],
    icon: ShieldCheck,
  },
  {
    title: "Profitability",
    points: [
      "Reduce total cost of partnership",
      "Create sustainable pipeline",
      "Generate recurrent revenue",
    ],
    icon: CircleDollarSign,
  },
];

export default function OnboardingBenefitsSection({
  heading = "Benefits",
  benefits = ONBOARDING_BENEFITS,
  footerHighlight = "ALE’s structured approach to Partner onboarding helps reduce complexity, onboard Partners more quickly and reap better business outcomes.",
  footerCta = "Invest in your success. Take part in the ALE Partner onboarding process now.",
  footerNote = "To learn more, consult the Partner Program menu on MyPortal or contact your ALE Channel Sales Manager",
}) {
  return (
    <section className="w-full bg-white px-3 py-5 sm:px-6 sm:py-10 md:py-20 lg:px-8">
      <div className="mx-auto max-w-285 sm:px-4">
        {/* Benefits Grid Block */}
        <div>
          <h2 className="bg-(--primary,#3895d3) py-2 text-center text-lg font-bold text-white sm:py-3 sm:text-xl">
            {heading}
          </h2>

          <div className="grid grid-cols-1 gap-y-6 p-4 text-center sm:grid-cols-2 sm:p-6 md:grid-cols-4 md:p-12">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              const isLast = index === benefits.length - 1;

              return (
                <div
                  key={benefit.title}
                  className="flex flex-col items-center"
                >
                  <div className="mb-4">
                    <IconComponent
                      className="h-12 w-12 text-(--primary,#3895d3)"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mb-3 font-bold text-(--primary,#3895d3)">
                    {benefit.title}
                  </h3>

                  <div
                    className={`h-full sm:px-4 ${
                      !isLast
                        ? "md:border-r-2 md:border-(--primary,#3895d3)"
                        : ""
                    }`}
                  >
                    <ul className="space-y-1.5 leading-tight text-gray-600">
                      {benefit.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Callout Footer */}
        <div className="border-t border-gray-100 p-4 text-center sm:p-6 md:p-10">
          <p className="mb-6 font-bold text-[#4B3E8E]">{footerHighlight}</p>
          <h3 className="mb-2 text-lg font-bold text-slate-900 sm:text-xl">
            {footerCta}
          </h3>
          <p className="text-sm text-gray-600">{footerNote}</p>
        </div>
      </div>
    </section>
  );
}