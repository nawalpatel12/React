// src/Solutions/SalesTeamHeroSection.jsx
export default function AboutUsHeroSection({
  title = "Sales Team Automation",
  subtitle = "Let us tell you a little bit more about us",
  backgroundImage = "/dynamic.webp",
}) {
  return (
    <section className="relative flex h-72 w-full items-center justify-center overflow-hidden sm:h-96 md:h-112">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 h-full w-full">
        <img
          src={backgroundImage}
          alt="About us"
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
      </div>
    </section>
  );
}