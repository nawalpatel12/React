
import { CircleCheck } from "lucide-react";
import {
  SALES_TEAM_PAGE_DATA,
  applyFeatureOverrides,
  RURAL_DEVELOPMENT_PAGE_DATA,
} from "../../data/solutionPagesDataSection.";

const DEFAULT_CORE = SALES_TEAM_PAGE_DATA.coreFunctionality;

export default function SalesCoreFunctionalitySection({
  title = DEFAULT_CORE.title,
  subtitle = DEFAULT_CORE.subtitle,
  eyebrow = DEFAULT_CORE.eyebrow,
  features = DEFAULT_CORE.features,
  featureOverrides = {},
  imageSrc = DEFAULT_CORE.imageSrc,
  imageAlt = DEFAULT_CORE.imageAlt,
}) {
  const resolvedFeatures = applyFeatureOverrides(features, featureOverrides);

  return (
    <section className="w-full bg-slate-50 px-3 py-5 sm:px-6 sm:py-10 md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl sm:px-4">
        {/* Header */}
        <div className="mb-5 text-center sm:mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-base text-slate-600">
            {subtitle}
          </p>
          <div className="mx-auto mt-4 h-1.5 w-20 rounded-full bg-(--primary,#3895d3)" />
        </div>

        {/* Split Content Card */}
        <div className="group relative">
          <div className="grid min-h-125 grid-cols-1 lg:grid-cols-2">
            {/* Left Column: Feature List */}
            <div className="flex flex-col justify-center rounded-t-3xl bg-white p-4 sm:p-8 lg:rounded-3xl">
              <span className="mb-4 text-sm font-bold tracking-widest text-(--primary,#3895d3) uppercase">
                {eyebrow}
              </span>

              <ul className="space-y-4">
                {resolvedFeatures.map((item) => (
                  <li key={item.title}>
                    <h3 className="mt-3 mb-2 text-sm leading-tight font-extrabold text-slate-900 italic sm:text-base">
                      {item.title}
                    </h3>
                    <div className="group/item flex items-start">
                      <CircleCheck
                        className="mt-0.5 mr-2 h-4 w-4 shrink-0 text-(--primary,#3895d3) transition-transform group-hover/item:scale-125 sm:h-5 sm:w-5"
                        aria-hidden="true"
                      />
                      <p className="leading-relaxed font-medium text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Image Preview */}
            <div className="relative flex h-40 items-center justify-center rounded-b-3xl bg-blue-50/50 sm:h-auto sm:p-12 lg:rounded-r-3xl lg:rounded-bl-none">
              <img
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-xl object-contain sm:h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}