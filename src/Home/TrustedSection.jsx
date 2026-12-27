
import React, { useState, useEffect } from "react";
import { Users, TrendingUp } from "lucide-react";

const trustedImages = [
  { id: 1, src: "/trusted3.webp", alt: "Trusted Brands Slide 1" },
  { id: 2, src: "/trusted2.webp", alt: "Trusted Brands Slide 2" },
  { id: 3, src: "/trusted1.webp", alt: "Trusted Brands Slide 3" },
];

export default function TrustedSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  // Add the first slide at the end for infinite looping
  const slides = [...trustedImages, trustedImages[0]];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Reset to the first slide after the cloned slide finishes
  const handleTransitionEnd = () => {
    if (activeSlide === trustedImages.length) {
      setTransitionEnabled(false);
      setActiveSlide(0);
    }
  };

  // Re-enable transition after resetting
  useEffect(() => {
    if (!transitionEnabled) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
        });
      });
    }
  }, [transitionEnabled]);

  return (
    <section className="bg-white w-full py-5 sm:py-10 md:py-20 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-12 lg:gap-20 items-center">

          {/* Left Column: Copy & Stats */}
          <div className="flex flex-col space-y-3 sm:space-y-8">
            <div className="space-y-2 sm:space-y-4">
              <h1 className="font-bold text-md sm:text-2xl md:text-3xl text-[#242360]">
                Trusted by great brands
              </h1>
              <div className="w-20 h-1.5 bg-[#44a5db] rounded-full" />
              <p className="text-gray-600 leading-relaxed max-w-xl text-sm sm:text-base">
                HSPL’s esteemed customers derive huge business benefits as a
                result of the automation of after-sales value-chain using our
                state-of-the-art technology solutions. We are proud to maintain
                long, trusted associations with global leaders.
              </p>
            </div>

            {/* Metrics Row */}
            <div className="flex sm:grid grid-cols-2 md:grid-cols-3 gap-6 border-t border-gray-100 pt-3 sm:pt-8">
              <div className="flex flex-col space-y-1 -mt-5">
                <div className="flex items-center space-x-2 mb-1">
                  <Users className="w-5 h-5 text-[#44a5db]" />
                </div>
                <span className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900">
                  18k
                </span>
                <span className="text-[12px] sm:text-sm font-medium text-gray-500 uppercase tracking-wide">
                  DMS Users
                </span>
              </div>

              <div className="flex flex-col space-y-1 -mt-5">
                <div className="flex items-center space-x-2 mb-1">
                  <TrendingUp className="w-5 h-5 text-[#44a5db]" />
                </div>
                <span className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900">
                  15 Years
                </span>
                <span className="text-[12px] sm:text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Trusted Partnership
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Infinite Swiper Carousel */}
          <div>
            <section className="w-full">
              <div className="relative w-full pb-12 overflow-hidden">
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
                  {slides.map((img, index) => (
                    <div
                      key={index}
                      className="w-full shrink-0 flex-none"
                    >
                      <div className="relative w-full h-full overflow-hidden rounded-sm group sm:p-10 content-center">
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="w-full h-full p-4 object-contain"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

        </div>
      </div>
    </section>
  );
}
