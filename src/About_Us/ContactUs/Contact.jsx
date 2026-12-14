import { CONTACT_US_PAGE_DATA } from "../../data/solutionPagesDataSection";

export default function Contact({
  title = CONTACT_US_PAGE_DATA.hero.title,
  subtitle = CONTACT_US_PAGE_DATA.hero.subtitle,
  backgroundImage = "/dynamic.webp",
}) {
  return (
    <section className="relative flex h-72 w-full items-center justify-center overflow-hidden sm:h-96 md:h-112">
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
        <h3 className="text-sm font-semibold mb-10 uppercase tracking-widest ">
          Contact Us
        </h3>
        <h1 className="mb-2 text-xl font-bold tracking-tight sm:mb-3 sm:text-3xl md:text-4xl">
          {title}
        </h1>
        <p className="text-base font-medium text-gray-200 sm:text-lg md:text-xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
