import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import {
  Award,
  Zap,
  Users,
  ShieldCheck,
  ChartNoAxesColumnIncreasing,
  Puzzle,
  ChevronRight,
} from "lucide-react";

const WHY_FEATURES = [
  {
    title: "15+ Years of Domain Expertise",
    description:
      "Deep-rooted experience in FMCG/CPG automation. We don't just build software; we build solutions that understand ground-level distribution realities.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    icon: Award,
    iconColor: "text-blue-500",
  },
  {
    title: "Proven Enterprise Scalability",
    description:
      "Trusted by thousands of brands to handle massive transaction volumes. Our architecture ensures zero lag even as your regional footprint expands.",
    image: "/whyleading1.jpeg",
    icon: Zap,
    iconColor: "text-amber-500",
  },
  {
    title: "Seamless Enterprise Adoption",
    description:
      "Designed for rapid deployment with minimal disruption. Whether you're a startup or a global giant, our flexible modules adapt to your workflow.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
    icon: Users,
    iconColor: "text-emerald-500",
  },
  {
    title: "Next-Gen Security & Tech",
    description:
      "Built on a modern stack with ISO 27001 & SOC 2 compliance. We guarantee data integrity and lightning-fast performance for mission-critical ops.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    icon: ShieldCheck,
    iconColor: "text-indigo-500",
  },
  {
    title: "End-to-End Implementation",
    description:
      "We are with you from requirement gathering to post-launch training. Our hands-on approach ensures 100% user adoption and ROI.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    icon: ChartNoAxesColumnIncreasing,
    iconColor: "text-rose-500",
  },
  {
    title: "Unified Sales Ecosystem",
    description:
      "A one-stop platform combining DMS, SFA, and Retailer Apps. Streamline your entire downstream supply chain in one single dashboard.",
    image:
      "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=800",
    icon: Puzzle,
    iconColor: "text-cyan-500",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="bg-sky-100 px-3 py-5 sm:px-4 sm:py-10 md:py-24">
      <div className="mx-auto w-full">
        {/* Header */}
        <div className="mb-4 flex flex-col justify-around gap-6 sm:mb-12 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              Why leading brands choose{" "}
              <span className="text-[#44a5db]">
                SalesFusion DMS
              </span>
            </h2>
            <p className="mt-4 text-sm text-slate-600 sm:text-md">
              Driving efficiency and growth through decades of innovation and
              specialized industry focus.
            </p>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <span className="text-sm font-semibold tracking-widest text-slate-400 uppercase">
              Swipe to explore
            </span>
            <ChevronRight className="h-5 w-5 text-slate-400" />
          </div>
        </div>

        {/* Feature Cards */}
        <Swiper
          modules={[Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true, dynamicBullets: true }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
            1280: { slidesPerView: 4, spaceBetween: 24 },
          }}
          className="customer-swiper pb-14!"
        >
          {WHY_FEATURES.map((item, index) => {
            const IconComponent = item.icon;
            const isAlternate = index % 2 === 1;
            return (
              <SwiperSlide key={item.title} className="h-auto">
                <div
                  className={`group flex flex-col overflow-hidden rounded-lg border border-slate-100 bg-slate-50 transition-all duration-300 hover:bg-white hover:shadow-xl sm:rounded-3xl ${
                    isAlternate
                      ? "h-100 sm:h-110"
                      : "h-110 sm:h-120"
                  }`}
                >
                  {/* Card Image Wrapper */}
                  <div className="relative h-35 shrink-0 overflow-hidden sm:h-56">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent opacity-60" />
                    <div className="absolute bottom-4 left-6 rounded-lg border border-white/20 bg-white/10 p-2 backdrop-blur-md">
                      <IconComponent className={`h-6 w-6 ${item.iconColor}`} />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col p-4 sm:p-8">
                    <h3 className="mb-4 text-lg font-bold text-slate-900 transition-colors group-hover:text-(--primary,#3895d3) sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="line-clamp-4 text-sm leading-relaxed text-slate-600 sm:line-clamp-none sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}