import React from "react";

function HeroSection() {
  return (
    <section className="relative overflow-hidden font-sans-serif bg-linear-to-br from-[#0b3c66] via-[#0e4a7b] to-[#0b3c66] py-5 sm:py-10">
      {/* Background Decorations */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-500/30 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl"></div>

      {/* Main Container */}
      <div className="relative container mx-auto px-3 sm:px-6">
        <div className="grid items-center gap-16 sm:gap-16 lg:grid-cols-2">
          {/* Left Side - Video */}
          <div className="relative mx-8 sm:mx-0">
            <div className="rounded-lg sm:rounded-2xl border border-white/10 bg-white/10 p-1 sm:p-3 backdrop-blur-xl shadow-2xl">
              <video
                src="/bannervideo2.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full rounded-md sm:rounded-xl"
              />
            </div>

            {/* Floating Label */}
            <div className="absolute -bottom-6 left-6 rounded-lg sm:rounded-xl bg-white px-3 sm:px-5 py-1.5 sm:py-3 text-xs sm:text-sm font-semibold text-[#0b3c66] shadow-lg">
              Real-time FMCG Analytics
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="text-white">
            {/* Badge */}
            <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-sm font-bold tracking-wide text-white">
              SalesFusion Platform
            </span>

            {/* Heading */}
            <h2 className="mt-4 sm:mt-6 text-md sm:text-md lg:text-3xl font-bold leading-tight">
              Features Enhancing
              <br />
              <span className="text-white">FMCG Distribution Management</span>
            </h2>

            {/* Description */}
            <p className="mt-2 sm:mt-6 max-w-xl text-base sm:text-lg text-blue-100 leading-relaxed">
              Gain complete visibility and control over inventory, sales,
              payments, promotions, and distributor performance — all from one
              intelligent platform.
            </p>

            {/* Features Image */}
            <div className="relative mt-5 sm:mt-10 px-10 sm:px-0">
              <img
                src="/hero6.webp"
                alt="FMCG Features"
                loading="lazy"
                className="w-full rounded-2xl shadow-2xl ring-1 ring-white/10 sm:px-20"
              />

              {/* Image Glow */}
              <div className="absolute inset-0 -z-10 rounded-2xl bg-cyan-400/20 blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
