// src/Components/OpenPositionsSection.jsx
import React from "react";

const OPEN_POSITIONS = [
  {
    id: 1,
    title: "Senior Node.js Developer",
    postedDate: "15 Jan, 2026",
    href: "/career/senior-nodejs-developer",
  },
  {
    id: 2,
    title: "Junior Backend Developer",
    postedDate: "15 Jan, 2026",
    href: "/career/junior-backend-developer",
  },
  {
    id: 3,
    title: "Senior React Developer",
    postedDate: "15 Jan, 2026",
    href: "/career/senior-react-developer",
  },
  {
    id: 4,
    title: "Junior React Developer",
    postedDate: "15 Jan, 2026",
    href: "/career/junior-react-developer",
  },
  {
    id: 5,
    title: "Enterprise Sales Manager – SaaS",
    postedDate: "15 Jan, 2026",
    href: "/career/enterprise-sales-manager-saas",
  },
  {
    id: 6,
    title: "Operations & Admin Executive",
    postedDate: "15 Jan, 2026",
    href: "/career/operations-admin-executive",
  },
  {
    id: 7,
    title: "Data Analyst – BI & Reporting",
    postedDate: "15 Jan, 2026",
    href: "/career/data-analyst-bi-reporting",
  },
  {
    id: 8,
    title: "QA Engineer (Manual & Automation)",
    postedDate: "15 Jan, 2026",
    href: "/career/qa-engineer-manual-automation",
  },
  {
    id: 9,
    title: "Customer Care Executive (Manual & Automation)",
    postedDate: "25 Jan, 2026",
    href: "/career/customer-care-executive-manual-automation",
  },
];

export default function OpenPositionsSection({
  title = "Open Positions",
  description = "Hey, you! To sum it up: we believe in people's power to contribute to the greater good and make their time worth it. So, scroll through our open positions, and if you recognize a place where you can belong, do feel free to apply.",
  positions = OPEN_POSITIONS,
  onSelectRole,
}) {
  return (
    <section className="w-full bg-[#F5F7FA] px-3 py-5 sm:px-6 sm:py-8 md:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-4 text-center sm:mb-12">
          <h2 className="mb-2 text-3xl font-bold text-slate-900 sm:mb-4 sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-500">
            {description}
          </p>
        </div>

        {/* Positions Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {positions.map((role) => (
            <div
              key={role.id}
              className="flex flex-col justify-between rounded-lg bg-slate-900 p-3 shadow-sm transition-shadow duration-300 hover:shadow-md sm:min-h-35 sm:p-6"
            >
              <div>
                <h3 className="mb-6 text-lg font-bold text-white">
                  {role.title}
                </h3>
              </div>

              <div className="mt-auto flex items-center justify-between">
                <span className="text-sm font-medium text-gray-400">
                  {role.postedDate}
                </span>

                {onSelectRole ? (
                  <button
                    type="button"
                    onClick={() => onSelectRole(role)}
                    className="cursor-pointer text-sm font-semibold text-green-400 transition-colors hover:text-green-300"
                  >
                    Apply Now
                  </button>
                ) : (
                  <a
                    href={role.href}
                    className="text-sm font-semibold text-green-400 transition-colors hover:text-green-300"
                  >
                    Apply Now
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}