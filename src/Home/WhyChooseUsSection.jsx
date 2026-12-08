
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slidesData = [
  {
    id: "endtoend",
    title: "End-to-end Implementation",
    description:
      "We stand with you every step of the way in your distribution journey. Taking ownership of the project from inception to completion by closely working with stakeholders and ensuring satisfaction at every stage.",
    image: "/image8.png",
  },
  {
    id: "scalable",
    title: "Scalable Technology",
    description:
      "Our solutions are designed to scale seamlessly as your business grows, ensuring performance, reliability, and flexibility.",
    image: "/scalable.png",
  },
  {
    id: "supported",
    title: "Dedicated Support",
    description:
      "A committed support team that ensures quick resolutions, proactive monitoring, and long-term success.",
    image: "/supported.png",
  },
];

export default function WhyChooseUsSection() {
  const [activeSlide, setActiveSlide] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isResetting, setIsResetting] = useState(false);

  const slides = [
    slidesData[slidesData.length - 1],
    ...slidesData,
    slidesData[0],
  ];

  const handleNext = () => {
    if (isResetting) return;
    setActiveSlide((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (isResetting) return;
    setActiveSlide((prev) => prev - 1);
  };

  const handleTransitionEnd = () => {
    if (
      activeSlide === slidesData.length + 1 ||
      activeSlide === 0
    ) {
      setIsResetting(true);
      setTransitionEnabled(false);

      setActiveSlide(
        activeSlide === slidesData.length + 1
          ? 1
          : slidesData.length
      );
    }
  };

  useEffect(() => {
    if (isResetting) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
          setIsResetting(false);
        });
      });
    }
  }, [isResetting]);

  return (
    <section className="relative w-full bg-[#0e5288] py-5 sm:py-10 md:py-20">
      <div className="container mx-auto px-4 sm:max-w-[80%]">

        <h1 className="mb-4 text-center text-2xl font-semibold text-white sm:mb-12 sm:text-3xl md:text-4xl">
          Why do businesses choose SalesFusion over others?
        </h1>

        <div className="flex items-center gap-2 sm:gap-5">

          {/* Previous Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Slide"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0e5288] text-[#0e5288] shadow-md  sm:h-12 sm:w-12 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>

          {/* Slider */}
          <div className="min-w-0 flex-1 overflow-hidden rounded-tl-[30px] rounded-br-[30px] sm:rounded-tl-[50px] sm:rounded-br-[50px]">
            <div
              onTransitionEnd={handleTransitionEnd}
              className={`flex ${
                transitionEnabled
                  ? "transition-transform duration-500 ease-in-out"
                  : ""
              }`}
              style={{
                transform: `translateX(-${activeSlide * 100}%)`,
              }}
            >
              {slides.map((slide, index) => (
                <div
                  key={`${slide.id}-${index}`}
                  className="w-full shrink-0 flex-none"
                >
                  <div className="grid min-h-65 items-center gap-8 rounded-tl-4xl bg-white px-4 py-5 sm:min-h-75 sm:p-8 md:grid-cols-2 md:p-12">

                    <div>
                      <h3 className="mb-4 text-2xl font-bold text-[#0e5288] md:text-3xl">
                        {slide.title}
                      </h3>

                      <p className="line-clamp-6 leading-relaxed text-gray-600 md:line-clamp-none">
                        {slide.description}
                      </p>
                    </div>

                    <div className="hidden justify-center md:flex">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="max-h-64 w-auto object-contain"
                      />
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Slide"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0e5288] text-[#0e5288] shadow-md  sm:h-12 sm:w-12 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6 text-white" />
          </button>

        </div>
      </div>
    </section>
  );
}
