export default function HeroBanner({
  title = "Sales Team Automation",
  subtitle = "Let us tell you a little bit more about us",
  ctaLabel = "Book Demo",
  onCtaClick,
  ctaHref = "/distributor-operations-platform",
  backgroundImage = "/images/dynamic.jpg",
  backgroundAlt = "Team background",
}) {
  return (
    <section className="relative flex h-52.5 w-full items-center justify-center overflow-hidden sm:h-[350px] md:h-[450px]">
      {/* Background Image & Dark Overlay */}
      <div className="absolute inset-0 h-full w-full">
        <img
          src={backgroundImage}
          alt={backgroundAlt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white sm:px-6 lg:px-8">
        <h1 className="mb-2 text-2xl font-bold tracking-tight sm:mb-4 sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <p className="text-base font-medium text-gray-200 sm:text-lg md:text-xl">
          {subtitle}
        </p>

        <div className="mt-4 sm:mt-8">
          {ctaHref ? (
            <a
              href={ctaHref}
              className="inline-block rounded bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 sm:px-5 sm:py-2.5 sm:text-base"
            >
              {ctaLabel}
            </a>
          ) : (
            <button
              type="button"
              onClick={onCtaClick}
              className="cursor-pointer rounded bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 sm:px-5 sm:py-2.5 sm:text-base"
            >
              {ctaLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}