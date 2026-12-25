
import { CAREER_PAGE_DATA } from "../../data/solutionPagesDataSection";
import { Link } from "react-router-dom";

export default function CareerSection({
  title = CAREER_PAGE_DATA.hero.title,
  subtitle = CAREER_PAGE_DATA.hero.subtitle,
  buttonText = CAREER_PAGE_DATA.hero.buttonText,
  backgroundImage = "/dynamic.webp",
  onBookDemo,
  buttonHref = CAREER_PAGE_DATA.hero.buttonHref,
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
          Careers
        </h3>
        <h1 className="mb-2 text-xl font-bold tracking-tight sm:mb-3 sm:text-3xl md:text-4xl">
          {title}
        </h1>
        <p className="text-base font-medium text-gray-200 sm:text-lg md:text-xl">
          {subtitle}
        </p>

        <div className="mt-4 sm:mt-8 uppercase">
          {onBookDemo ? (
            <button
              type="button"
              onClick={onBookDemo}
              className="cursor-pointer rounded bg-red-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 sm:px-5 sm:py-2.5 sm:text-base"
            >
              {buttonText}
            </button>
          ) : (
            <Link
              to={buttonHref}
              className="inline-block rounded bg-red-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 sm:px-5 sm:py-2.5 sm:text-base"
            >
              {buttonText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
