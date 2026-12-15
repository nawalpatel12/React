import React from "react";
import { Users } from "lucide-react";
import { ONBOARDING_MILESTONES } from '../../data/solutionPagesDataSection'

export default function OnboardingJourneySection({
  badge = "The onboarding journey",
  title = "Quick and efficient onboarding for success",
  description = "The Partner onboarding journey is a well-structured program designed to help Partners become successful and profitable selling ALE solutions, products and services. It complements the Partner Program. Onboarding begins after the contract is signed and provides a milestone roadmap the first 12 months of the partnership agreement. It is the start of a long and fruitful relationship.",
  statValue = "50+",
  statLabel = "Partners onboarded each year",
  timelineLabel = "T0 = Contract Signature",
}) {
  return (
    <section className="w-full bg-white px-3 py-5 sm:px-6 sm:py-10 md:py-20 lg:px-8">
      <div className="mx-auto max-w-285 sm:px-4">
        {/* Top Tab Badge */}
        <h1 className="inline-block rounded-t-lg bg-(--primary,#3895d3) px-8 py-2 text-lg font-bold text-white sm:text-xl">
          {badge}
        </h1>

        {/* Intro & Stat Row */}
        <div className="mt-8 gap-8 sm:flex">
          <div className="sm:w-2/3">
            <h2 className="text-2xl leading-tight font-bold text-(--primary,#3895d3) sm:text-3xl">
              {title}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              {description}
            </p>
          </div>

          <div className="mt-5 flex flex-col items-center justify-center border-gray-200 pl-4 text-center sm:mt-0 sm:w-1/3 sm:border-l">
            <Users
              className="h-12 w-12 text-(--primary,#3895d3)"
              aria-hidden="true"
            />
            <span className="mt-2 text-3xl font-black text-(--primary,#3895d3) sm:text-5xl">
              {statValue}
            </span>
            <span className="mt-1 text-sm font-bold text-(--primary,#3895d3) uppercase">
              {statLabel}
            </span>
          </div>
        </div>

        {/* Timeline & Milestone Roadmap */}
        <div className="relative mt-12 flex gap-3">
          {/* Vertical Left Sidebar */}
          <div className="hidden w-10 rotate-180 items-center justify-center bg-(--primary,#3895d3) py-10 text-xs font-bold text-white uppercase [writing-mode:sideways-lr] sm:flex">
            <h2>{timelineLabel}</h2>
          </div>

          {/* Milestone Rows */}
          <div className="flex-1 space-y-1 overflow-hidden">
            {ONBOARDING_MILESTONES.map((milestone) => (
              <div key={milestone.duration} className="mb-4 sm:mb-8">
                {/* Chevron Progress Header */}
                <div
                  className={`relative m-0 h-8.75 bg-(--primary,#3895d3) sm:h-12.5 ${milestone.bannerWidth}`}
                >
                  <div className="absolute top-0 left-0 aspect-square h-8.75 origin-top-left scale-[0.707] rotate-45 bg-white sm:h-12.5" />
                  <div className="absolute top-1/2 right-0 aspect-square h-8.75 origin-center translate-x-1/2 -translate-y-1/2 scale-[0.707] rotate-45 bg-(--primary,#3895d3) sm:h-12.5" />
                  <span className="absolute top-1/2 right-5 -translate-y-1/2 transform text-sm font-bold text-white sm:text-lg">
                    {milestone.duration}
                  </span>
                </div>

                {/* 4-Column Details Box */}
                <div className="relative border-2 border-(--primary,#3895d3) p-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
                    {milestone.columns.map((col) => (
                      <div key={col.heading}>
                        <h3 className="mb-2 text-sm font-bold text-slate-900">
                          {col.heading}
                        </h3>
                        <ul className="ml-4 list-disc space-y-1 text-slate-700">
                          {col.items.map((point) => (
                            <li key={point} className="text-sm sm:text-base">
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}