import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  ClipboardList,
  Package,
  Users,
  CheckCircle2,
} from 'lucide-react';

const brandBuddyTabs = [
  {
    id: 'attendance',
    label: 'Leave & Attendance',
    icon: MapPin,
    heading: 'Geo-Fenced Attendance',
    summary:
      'Eliminate time-theft and ensure field accountability with location-intelligent check-ins.',
    image: '/attendance.webp',
    points: [
      'Ensures promoters are physically present at assigned stores via GPS.',
      'Prevents location fraud with real-time geo-validation and selfie-capture.',
      'Digitized punch-in/out tracking perfectly aligned with promoter rosters.',
      'Automatic flagging of irregular check-ins for immediate manager review.',
    ],
  },
  {
    id: 'orders',
    label: 'Sales Order Management',
    icon: ClipboardList,
    heading: 'Streamlined In-Store Order Capture',
    summary:
      'Empower promoters and field reps to log retail orders quickly and accurately right from the floor.',
    image: '/orderdetail.webp',
    points: [
      'Fast SKU selection with live scheme and promotional visibility.',
      'Reduces manual order entry errors and delays between store and dispatch.',
      'Real-time order status updates for supervisors and operations teams.',
      'Supports structured reporting across outlets, territories, and campaigns.',
    ],
  },
  {
    id: 'master',
    label: 'Store & Product Master',
    icon: Package,
    heading: 'Centralized Store & SKU Catalog',
    summary:
      'Keep outlet profiles, product catalogs, and campaign assortments consistent across every touchpoint.',
    image: '/centralized2.webp',
    points: [
      'Single source of truth for store locations, tiers, and active product SKUs.',
      'Quickly roll out new product launches and promotional assortments.',
      'Standardizes retail data to improve reporting accuracy across regions.',
      'Simplifies catalog maintenance for merchandising and operations leads.',
    ],
  },
  {
    id: 'mapping',
    label: 'Promoter-Store Mapping',
    icon: Users,
    heading: 'Dynamic Promoter-to-Store Assignment',
    summary:
      'Assign, reassign, and balance promoter coverage across retail outlets without operational friction.',
    image: '/intelligent.webp',
    points: [
      'Clear alignment between promoters, primary stores, and backup coverage.',
      'Instant reassignment during leave, shift changes, or seasonal spikes.',
      'Improves outlet coverage efficiency and campaign execution speed.',
      'Gives managers full visibility into territory staffing and workload.',
    ],
  },
];

export default function BrandBuddyFeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabStripRef = useRef(null);

  const currentTab = brandBuddyTabs[activeIndex];

  const handlePrev = () => {
    tabStripRef.current?.slidePrev();
  };

  const handleNext = () => {
    tabStripRef.current?.slideNext();
  };

  return (
    <section className="py-8 sm:py-12 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-3 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-4 sm:mb-16">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#44a5db] mb-4 sm:mb-6">
            Core Features of BrandBuddy
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4 sm:mb-8">
            BrandBuddy is more than just an in-shop promoter app. It’s a
            full-featured operational engine built for fast, secure, and
            reliable execution of in-store campaigns. We close the visibility
            loop between planning and performance.
          </p>

          <div className="inline-block px-3 sm:px-6 py-2 bg-slate-50 rounded-full border border-slate-100 text-slate-800 text-xs sm:text-sm font-medium">
            What makes BrandBuddy a must-have tool for retail management?
          </div>
        </div>

        {/* Feature Tab Bar with Prev/Next Controls */}
        <div className="relative max-w-5xl mx-auto mb-4 sm:mb-16 px-6 sm:px-12">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous feature"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-6 sm:w-10 h-6 sm:h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-slate-100 text-slate-400 hover:text-[#44a5db] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          
            <Swiper
              modules={[FreeMode]}
              freeMode
              slidesPerView="auto"
              spaceBetween={10}
              speed={400}
              onSwiper={(swiper) => {
                tabStripRef.current = swiper;
              }}
              className="feature-swiper flex items-center"
            >
              {brandBuddyTabs.map((tab, index) => {
                const TabIcon = tab.icon;
                const isActive = index === activeIndex;

                return (
                  <SwiperSlide key={tab.id} className='!w-auto'>
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`text-[12px] text-[#44a5db] sm:text-base flex items-center gap-2 px-2 sm:px-6 py-2 sm:py-4 rounded-xl font-bold transition-all whitespace-nowrap border-b-2 cursor-pointer ${
                      isActive
                        ? 'text-(--primary) border-(--primary) bg-blue-50/50'
                        : 'text-slate-400 border-transparent hover:text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <TabIcon className="w-4 sm:w-5 h-4 sm:h-5" />
                    <span>{tab.label}</span>
                  </button>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next feature"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-6 sm:w-10 h-6 sm:h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-slate-100 text-slate-400 hover:text-[#44a5db] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Active Feature Detail Card */}
        <div className="max-w-6xl mx-auto bg-slate-50 rounded-2xl sm:rounded-[3rem] px-3 py-4 sm:p-8 md:p-16 border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 items-center">
            {/* Visual Preview */}
            <div className="relative order-1 lg:order-2">
              <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full scale-110 pointer-events-none" />
              <div className="relative rounded-3xl shadow-lg sm:shadow-2xl overflow-hidden">
                <div className="bg-white p-4">
                  <img
                    src={currentTab.image}
                    alt={currentTab.heading}
                    loading="lazy"
                    width="1600"
                    height="912"
                    decoding="async"
                    className="w-full h-auto rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Feature Copy & Bullet Points */}
            <div className="order-2 lg:order-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                {currentTab.heading}
              </h2>

              <p className="text-slate-600 text-sm sm:text-base mb-4 sm:mb-8">
                {currentTab.summary}
              </p>

              <ul className="space-y-2 sm:space-y-4">
                {currentTab.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-1.5 sm:gap-3 group"
                  >
                    <div className="mt-1 bg-blue-100 p-1 rounded-full text-(--primary) group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-slate-700 text-xs sm:text-base leading-relaxed font-medium">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}