import { CAREER_PAGE_DATA } from "../../data/solutionPagesDataSection";

export default function WhySalesfusion() {
  return (
    <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl text-center">
        {/* Heading */}
        <h2 className="mb-10 text-2xl font-bold tracking-tight text-slate-900 sm:mb-14 sm:text-3xl md:mb-16 md:text-4xl">
          Why
          <span className="mx-2 text-[#44a5db]">Sales Fusion</span>
          Software
        </h2>

        {/* 3x2 Features Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-16">
          {CAREER_PAGE_DATA.features.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center px-2 text-center"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center sm:mb-5 sm:h-16 sm:w-16">
                <img
                  src={item.icon}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="mb-2.5 text-base font-bold text-[#44a5db] sm:mb-3 sm:text-lg">
                {item.title}
              </h3>

              <p className="max-w-72.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}