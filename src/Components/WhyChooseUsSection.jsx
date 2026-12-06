import { useState } from "react";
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
  const [activeSlide, setActiveSlide] = useState(0);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? slidesData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slidesData.length);
  };

  return (
    <section className="relative w-full bg-[#0e5288] py-5 sm:py-10 md:py-20">
      <div className="container mx-auto px-4 sm:max-w-[80%]">
        <h1 className="mb-4 text-center text-2xl font-semibold text-white sm:mb-12 sm:text-3xl md:text-4xl">
          Why do businesses choose SalesFusion over others?
        </h1>

        {/* Carousel Wrapper */}
        <div className="relative rounded-tl-[30px] rounded-br-[30px] bg-white sm:px-12 sm:rounded-tl-[50px] sm:rounded-br-[50px] md:bg-transparent">
          <div className="overflow-hidden rounded-tl-[50px] rounded-br-[50px]">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {slidesData.map((slide) => (
                <div key={slide.id} className="w-full shrink-0 flex-none">
                  <div className="grid items-center gap-8 rounded-tl-4xl bg-white px-4 py-5 sm:p-8 md:grid-cols-2 md:p-12">
                    <div>
                      <h3 className="mb-4 text-2xl font-bold text-[#0e5288] md:text-3xl">
                        {slide.title}
                      </h3>
                      <p className="line-clamp-6 text-gray-600 leading-relaxed md:line-clamp-none">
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

          {/* Previous Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Slide"
            className="salesfusion-prev absolute left-2.5 top-1/2 z-30 flex h-4 w-4 -translate-y-1/2 items-center justify-center bg-gray-500 transition hover:scale-105 sm:left-10 sm:h-12 sm:w-12 sm:rounded-full sm:bg-transparent md:h-12 md:w-12 shadow-md cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Slide"
            className="salesfusion-next absolute right-2.5 top-1/2 z-30 flex h-4 w-4 -translate-y-1/2 items-center justify-center bg-gray-500 transition hover:scale-105 sm:right-10 sm:h-12 sm:w-12 sm:rounded-full sm:bg-transparent md:h-12 md:w-12 shadow-md cursor-pointer"
          >
            <ChevronRight className="h-6 w-6 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}
