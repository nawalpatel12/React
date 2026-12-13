export default function TradePulseSection() {
  return (
    <section className="relative bg-primary w-full py-5 sm:py-10 md:py-20 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-16 items-center">
          {/* Left Column: TradePulse Overview */}
          <div className="space-y-4 sm:space-y-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary leading-[1.1]">
              Experience <span className="text-(--primary)">Unmatched Efficiency</span> With salesfusion DMS
            </h1>

            <div className="flex items-center space-x-4 border-l-4 border-(--primary) pl-2 sm:pl-6 sm:py-2">
              <div className="bg-slate-900 text-white p-2 rounded-lg font-black text-[10px] sm:text-xl italic tracking-tighter">
                TRADE<span className="text-(--primary)">PULSE</span>
              </div>
              <p className="text-slate-500 font-medium italic">
                The Pulse of your Distribution
              </p>
            </div>

            <p className="text-slate-600 leading-relaxed max-w-xl">
              Transform your distribution operations with <strong>TradePulse</strong>. Designed to boost sales growth and enhance visibility across your supply chain, providing brands with accurate secondary sales data and stockist-level inventory control.
            </p>
          </div>

          {/* Right Column: TradePulse Visual */}
          <div className="relative w-full lg:h-full">
            <img
              src="/tradepulse.webp"
              alt="TradePulse distribution management"
              loading="lazy"
              width="1264"
              height="848"
              decoding="async"
              className="mx-auto w-full sm:w-1/2 lg:w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}