import { Link } from "react-router-dom";

export default function DistributionHeroSection({ onBookDemo }) {
  return (
    <section className="bg-white w-full py-5 sm:py-10 md:py-20 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center">
          {/* Left Column: Hero Visual */}
          <div className="order-2 lg:order-1 relative w-full h-52 sm:h-72 lg:h-full min-h-65 rounded-xl overflow-hidden">
            <img
              src="/shivit.webp"
              alt="Distribution management operations"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Right Column: Content & CTA */}
          <div className="order-1 lg:order-2 space-y-4 sm:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-100 bg-sky-100 text-[#44a5db] text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-(--primary) opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-100 text-[#44a5db]" />
              </span>
              Next-Gen Distribution
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-(--primary) leading-[1.1]">
              Revolutionize Your <br />
              <span className="text-[#44a5db]">Operations</span>
            </h1>

            <h2 className="text-lg sm:text-xl font-semibold text-slate-700 leading-snug max-w-lg">
              With Advanced Distribution <br />
              Management System Software
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl">
              Unlock your business potential with our cutting-edge software.
              Streamline order processing, optimise inventory management, and
              leverage data analytics for informed decision-making. Achieve
              excellence and accelerate your growth trajectory today.
            </p>

            <div className="pt-4 mb-4">
              {onBookDemo ? (
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="bg-[#0e5288] hover:bg-black text-white px-5 py-2.5 rounded-md font-bold transition-all active:scale-95 cursor-pointer"
                >
                  Book A Demo
                </button>
              ) : (
                <Link
                  to="/contact-us"
                  className="bg-[#0e5288] hover:bg-black text-white px-5 py-2.5 rounded-md font-bold transition-all active:scale-95 cursor-pointer"
                >
                  Book A Demo
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}