
import {
  ChartColumn,
  Settings2,
  PackageSearch,
  RotateCcw,
  Store,
  Zap,
  Wallet,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

const EMPOWER_FEATURES = [
  {
    title: "Real-Time Sales Visibility",
    description:
      "Gain instant insights into secondary sales from distributors to retailers, enabling precise data-driven forecasting.",
    icon: ChartColumn,
    iconColor: "text-[var(--primary, #3895d3)]",
    bgColor: "bg-blue-50",
  },
  {
    title: "Strategic Pricing Control",
    description:
      "Configure and enforce uniform pricing rules and promotional schemes instantly across your entire distribution network.",
    icon: Settings2,
    iconColor: "text-indigo-600",
    bgColor: "bg-indigo-50",
  },
  {
    title: "Smart Inventory Management",
    description:
      "Monitor distributor stock levels with precision to eliminate stockouts and reduce costly overstocking situations.",
    icon: PackageSearch,
    iconColor: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "Automated Returns Tracking",
    description:
      "Streamline damage logging and returns by SKU or invoice, ensuring complete accountability and reducing manual errors.",
    icon: RotateCcw,
    iconColor: "text-red-600",
    bgColor: "bg-red-50",
  },
  {
    title: "360° Outlet Insights",
    description:
      "Access detailed transaction histories for every outlet to drive hyper-targeted promotions and maximize field force impact.",
    icon: Store,
    iconColor: "text-emerald-600",
    bgColor: "bg-emerald-50",
  },
  {
    title: "Predictive Replenishment",
    description:
      "Automate stock replenishment based on real-time demand data for a seamless, uninterrupted supply chain.",
    icon: Zap,
    iconColor: "text-amber-600",
    bgColor: "bg-amber-50",
  },
  {
    title: "Maximized Distributor ROI",
    description:
      "Optimize delivery routes and stock rotation to boost distributor profitability and strengthen partnership loyalty.",
    icon: Wallet,
    iconColor: "text-cyan-600",
    bgColor: "bg-cyan-50",
  },
  {
    title: "Data-Driven Growth",
    description:
      "Harness advanced analytics to act as a catalyst for growth across General Trade channels and all key KPIs.",
    icon: TrendingUp,
    iconColor: "text-rose-600",
    bgColor: "bg-rose-50",
  },
  {
    title: "Frictionless Compliance",
    description:
      "Built-in GST-compliant invoicing, e-way billing, and automated tax reporting to keep your operations worry-free.",
    icon: ShieldCheck,
    iconColor: "text-green-600",
    bgColor: "bg-green-50",
  },
];

export default function EmpowerSection() {
  return (
    <section className="bg-white px-4 py-5 sm:py-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-5 text-center sm:mb-16">
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-[#1a234d] sm:text-4xl">
            Empower Your{" "}
            <span className="text-(--primary,#3895d3)">
              Distribution Network
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-base text-slate-600 sm:text-lg">
            The Heera DMS provides a comprehensive suite of tools designed to
            optimize your entire supply chain. From secondary sales visibility
            to automated compliance, we help FMCG brands scale with confidence.
          </p>
          <div className="mt-3 inline-block h-1 w-20 rounded-full bg-(--primary,#3895d3)" />
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {EMPOWER_FEATURES.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white px-4 pt-2 pb-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
              >
                <div className="mb-2 flex items-center gap-x-4">
                  <div
                    className={`h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-110 ${item.bgColor}`}
                  />
                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                </div>

                <p className="text-base leading-relaxed text-slate-600">
                  {item.description}
                </p>

                {/* Decorative Bottom Corner Circle */}
                <div className="absolute -right-10 -bottom-15 h-25 w-25 rounded-full bg-black sm:-right-8 sm:-bottom-8" />

                {/* Bottom Icon */}
                <div className="absolute right-2 bottom-2 sm:right-5 sm:bottom-5">
                  <IconComponent className={`h-6 w-6 ${item.iconColor}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}