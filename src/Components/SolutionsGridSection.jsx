const solutionsList = [
  {
    title: 'Distributor Operations Platform',
    description:
      "Achieve Sales growth & secondary sales visibility through Heera's Distribution Management Solutions",
    image: '/distributor.webp',
  },
  {
    title: 'Sales Team Automation',
    description:
      'Single platform that captures market demand, manages merchandising, journey planning & tracking for salesforce in real time',
    image: '/team.webp',
  },
  {
    title: 'Retail Partner App',
    description:
      'Discover new RTM (Route-to-market) and directly communicate with your retailers',
    image: '/partner.webp',
  },
  {
    title: 'Rural Distribution Management',
    description:
      'Expand your rural sales channels to match the pace of rural economic growth',
    image: '/rural.webp',
  },
  {
    title: 'Asset Tracking System',
    description:
      'Tracking & Monitoring Asset Deployments at Retail outlets and dealers',
    image: '/asset.webp',
  },
  {
    title: 'AI & Data Intelligence',
    description:
      'Cutting edge AI to generate actionable insights from your distribution data',
    image: '/ai.webp',
  },
];

export default function SolutionsGridSection() {
  return (
    <section className="bg-[#f4f8fc] w-full py-5 sm:py-10 md:py-20 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto sm:px-4">
        <h1 className="text-[#44a5db] text-2xl sm:text-3xl md:text-4xl font-semibold mb-5 sm:mb-14 text-center">
          How SalesFusion can help you?
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-14">
          {solutionsList.map((item) => (
            <div
              key={item.title}
              className="flex flex-col text-[#44a5db] items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-white shadow flex items-center justify-center text-2xl mb-5">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-contain p-3"
                />
              </div>

              <h3 className="text-(--primary) font-semibold text-base sm:text-lg mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed max-w-xs">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}