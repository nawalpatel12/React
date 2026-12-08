import React, { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "What exactly is a Distributor Management System (DMS)?",
    answer:
      "A DMS is a comprehensive digital ecosystem that streamlines the entire supply chain. It synchronizes warehouse inventory, automates order processing, and provides real-time visibility into secondary sales, ensuring that manufacturers and distributors are always in sync.",
  },
  {
    question: "How does the system improve supply chain visibility?",
    answer:
      "By utilizing real-time data syncing, our DMS tracks every product movement from the central hub to the retail shelf. This eliminates 'blind spots' in your distribution network and helps prevent stock-outs or overstocking.",
  },
  {
    question: "Can Heera DMS integrate with our existing ERP?",
    answer:
      "Absolutely. Our system is built with a robust API-first architecture, allowing seamless bi-directional integration with popular ERPs like SAP, Oracle, and Microsoft Dynamics, as well as custom accounting software.",
  },
  {
    question: "What ROI can we expect after implementation?",
    answer:
      "Most clients see a 15-20% reduction in distribution costs within the first six months. This is achieved through optimized route planning, reduced manual errors, and better credit management with retailers.",
  },
  {
    question: "Is the system mobile-friendly for field sales teams?",
    answer:
      "Yes, we provide a dedicated mobile application that works offline. Sales reps can take orders, track their targets, and view retail history even in remote areas with poor connectivity.",
  },
  {
    question: "How long does a typical implementation take?",
    answer:
      "Depending on the size of your network, a standard implementation ranges from 4 to 8 weeks. This includes system configuration, data migration, and comprehensive training for your staff and distributors.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-(--bg-secondary,#0e4b81) px-4 py-5 sm:px-6 sm:py-10 md:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-4 text-center sm:mb-16">
          <h2 className="mb-3 text-sm font-bold tracking-widest text-white uppercase">
            Got Questions?
          </h2>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white">
            Everything you need to know about optimizing your distribution
            network with Heera DMS.
          </p>
        </div>

        {/* Accordion Grid */}
        <div className="grid grid-cols-1 items-start gap-3 sm:gap-6 md:grid-cols-2">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="group rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-slate-300 sm:rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between p-3 text-left focus:outline-none sm:p-6"
                >
                  <div className="flex items-center gap-2 sm:gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-(--primary,#3895d3) transition-colors">
                      <HelpCircle className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-bold leading-tight text-slate-800 sm:text-base">
                      {item.question}
                    </span>
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Animated Answer Box */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-3 pb-3 sm:ml-12 sm:px-6 sm:pb-6">
                      <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}