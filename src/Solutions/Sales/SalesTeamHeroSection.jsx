// src/Solutions/SalesTeamHeroSection.jsx
import React from "react";

export default function SalesTeamHeroSection({
  title = "Sales Team Automation",
  subtitle = "Let us tell you a little bit more about us",
  buttonText = "Book Demo",
  backgroundImage = "/dynamic.webp",
  onBookDemo,
  buttonHref = "/book-demo",
}) {
  return (
    <section className="relative flex h-60 w-full items-center justify-center overflow-hidden sm:h-87.5 md:h-87.5">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 h-full w-full">
        <img
          src={backgroundImage}
          alt="Team background"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white sm:px-6 lg:px-8">
        <h1 className="mb-2 text-2xl font-bold tracking-tight sm:mb-4 sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <p className="text-base font-medium text-gray-200 sm:text-lg md:text-xl">
          {subtitle}
        </p>

        <div className="mt-4 sm:mt-8">
          {onBookDemo ? (
            <button
              type="button"
              onClick={onBookDemo}
              className="cursor-pointer rounded bg-red-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 sm:px-5 sm:py-2.5 sm:text-base"
            >
              {buttonText}
            </button>
          ) : (
            <a
              href={buttonHref}
              className="inline-block rounded bg-red-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 sm:px-5 sm:py-2.5 sm:text-base"
            >
              {buttonText}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}