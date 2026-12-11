// src/Solutions/BrandBuddyHeroSection.jsx
import React from "react";

export default function BrandBuddyHeroSection({
  badge = "Empower Your Brand",
  headingPrefix = "With",
  highlightText = "BrandBuddy",
  headingSuffix = "In-Store Promoter App",
  description = "Designed for modern CPG and retail brands, BrandBuddy is an advanced in-store promoter app that transforms how field teams operate. With smart dashboards, geo-fenced attendance, and live sales capture, your team can execute retail campaigns with precision, consistency, and absolute accountability.",
  buttonText = "BOOK A DEMO",
  onBookDemo,
  buttonHref = "/book-demo",
  imageSrc = "/images/custommobile.jpeg",
  imageAlt = "BrandBuddy App Interface",
}) {
  return (
    <section className="relative w-full bg-[#f8faff] py-5 sm:py-10 md:py-20 lg:py-32">
      <div className="container relative z-10 mx-auto px-3 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left Column: Text & CTA */}
          <div className="max-w-xl">
            <span className="mb-6 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-(--primary,#3895d3) uppercase">
              {badge}
            </span>

            <h1 className="mb-3 text-3xl leading-tight font-extrabold text-slate-900 sm:mb-6 sm:text-4xl lg:text-5xl">
              {headingPrefix}{" "}
              <span className="text-(--primary,#3895d3)">{highlightText}</span>{" "}
              {headingSuffix}
            </h1>

            <p className="mb-4 leading-relaxed text-slate-600 sm:mb-10">
              {description}
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              {onBookDemo ? (
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="cursor-pointer rounded-xl bg-(--primary,#3895d3) px-3 py-2 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 sm:px-8 sm:py-4 sm:text-base"
                >
                  {buttonText}
                </button>
              ) : (
                <a
                  href={buttonHref}
                  className="inline-block rounded-xl bg-(--primary,#3895d3) px-3 py-2 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 sm:px-8 sm:py-4 sm:text-base"
                >
                  {buttonText}
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-145">
              <img
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                width={1600}
                height={936}
                decoding="async"
                className="h-auto w-full px-5 drop-shadow-xl sm:px-0 sm:drop-shadow-[0_35px_35px_rgba(0,0,0,0.1)]"
              />
              <div className="absolute top-1/2 left-1/2 -z-10 h-4/5 w-4/5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-tr from-blue-500/10 to-indigo-500/5 blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}