import { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from '../../data/solutionPagesDataSection'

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
          <h1 className="text-xl font-extrabold text-white sm:text-3xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white">
            Everything you need to know about optimizing your distribution
            network with Heera DMS.
          </p>
        </div>

        {/* Accordion Grid */}
        <div className="grid grid-cols-1 items-start gap-3 sm:gap-6 md:grid-cols-2 ">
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
                  className={`flex w-full items-center justify-between rounded-xl p-3 text-left transition-all duration-300 focus:outline-none sm:rounded-2xl sm:p-6 ${
                    isOpen
                      ? "border-white shadow-[0_0_18px_rgba(255,255,255,0.78),0_0_38px_rgba(56,149,211,0.48)]"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-(--primary,#3895d3)  transition-colors">
                      <HelpCircle className="h-5 w-5" />
                    </div>
                    <span
                      className={`text-sm font-bold leading-tight transition-colors sm:text-base ${
                        isOpen ? "text-(--primary,#3895d3)" : "text-slate-800"
                      }`}
                    >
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