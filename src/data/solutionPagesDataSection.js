// src/data/solutionPagesData.js
import {
  Zap,
  SlidersHorizontal,
  ShieldHalf,
  Maximize2,
  Plug,
  Wallet,
  Gauge,
  Scan,
  Brain,
  MapPin,
  DollarSign,
  WifiOff,
  Database,
  Sparkles,
  MonitorPlay,
  FilePen,
  Rocket,
  BrainCircuit,
  RefreshCcw,
  LayoutDashboard,
  Network,
  UserRoundCheck,
  Timer,
  ChartColumn,
  Images,
  Mic,
  GraduationCap,
  Settings,
  Wrench,
  ShieldCheck,
  FileCheck,
  MapPinned,
  Store,
  TrendingUp,
} from "lucide-react";

export function applyFeatureOverrides(baseFeatures, overrides = {}) {
  return baseFeatures.map((item, index) => {
    const byTitle = overrides[item.title];
    const byIndex = overrides[index];

    if (!byTitle && !byIndex) {
      return item;
    }

    return {
      ...item,
      ...byIndex,
      ...byTitle,
    };
  });
}

export const DEFAULT_CONTENT_CAPABILITIES = [
  {
    tag: "Governance",
    title: "Centralized Asset Library",
    description:
      'Provides a single "source of truth" for the latest marketing-approved pitch decks, case studies, and ROI calculators.',
    icon: Database,
  },
  {
    tag: "Intelligence",
    title: "AI-Powered Recommendations",
    description:
      'Systems analyze deal stages and buyer personas to suggest the "next best asset," like technical whitepapers for CTOs.',
    icon: Sparkles,
  },
  {
    tag: "Engagement",
    title: "Interactive Digital Sales Rooms",
    description:
      "Replace static PDFs with trackable web pages (e.g., Qwilr). Track which sections prospects viewed and for how long.",
    icon: MonitorPlay,
  },
  {
    tag: "Efficiency",
    title: "Automated Document Creation",
    description:
      "Using CPQ functionality, reps generate complex, error-free proposals in minutes by pulling data directly from the CRM.",
    icon: FilePen,
  },
];

export const RETAIL_CONTENT_CAPABILITIES = [
  {
    tag: "Content Management",
    title: "Product Information Management (PIM)",
    description:
      "Acts as a single source of truth for technical specifications, instruction manuals, and rich media assets such as high-definition videos and 3D product models.",
    icon: Database,
  },
  {
    tag: "Enablement",
    title: "On-Demand Educational Assets",
    description:
      "Provides retailers with access to whitepapers, webinars, and training modules, while AI-driven guided selling helps identify the best products through dynamic recommendations.",
    icon: GraduationCap,
  },
  {
    tag: "Personalization",
    title: "Personalized Dashboards",
    description:
      "Delivers tailored content based on retailer behavior, including custom promotions, loyalty point balances, and region-specific sales trends.",
    icon: LayoutDashboard,
  },
  {
    tag: "AI Marketing",
    title: "AI-Generated Marketing Kits",
    description:
      "Empowers retailers with AI-generated social media assets and pre-written product descriptions, enabling faster and more effective product marketing with minimal effort.",
    icon: Sparkles,
  },
];

export const RURAL_CONTENT_CAPABILITIES = [
  {
    tag: "Content Management",
    title: "Vernacular Interface & AI Voice",
    description:
      "Modern platforms use local dialects for all menus and alerts. AI-powered voice assistants allow semi-literate field agents or shopkeepers to check stock or place orders via voice commands.",
    icon: Mic,
  },
  {
    tag: "Enablement",
    title: "Visual Product Catalogs",
    description:
      'High-resolution images and short "snackable" demonstration videos replace text-heavy descriptions. These videos often show "how-to-use" guides or "sachet-marketing" profit calculators for the retailer.',
    icon: Images,
  },
  {
    tag: "Personalization",
    title: "On-Demand Training (LMS)",
    description:
      "Integrated micro-learning modules train local distributors on new product features, storage best practices (e.g., cold chain for perishables), and compliance standards.",
    icon: GraduationCap,
  },
  {
    tag: "AI Marketing",
    title: "Dynamic Trade Schemes",
    description:
      'Content includes real-time notifications about local trade promotions (e.g., "Buy 10, Get 1 Free") that are customized down to the village level to match local festive seasons or harvest cycles.',
    icon: ChartColumn,
  },
];

export const AI_AND_INTELLIGENCE_CONTENT_CAPABILITIES = [
  {
    tag: "Content Management",
    title: "Hyper-Personalized Marketing",
    description:
      "AI uses deep customer data—including past purchases, click behavior, and even sentiment analysis—to create individualized product detail pages and marketing communications for every single user.",
    icon: UserRoundCheck,
  },
  {
    tag: "Enablement",
    title: "Automated Content Lifecycle",
    description:
      "Generative tools are now embedded directly into workflows to produce everything from high-SEO blogs and social media kits to high-quality product imagery and videos. This allows brands to test hundreds of creative variants simultaneously to see what converts best.",
    icon: RefreshCcw,
  },
  {
    tag: "Personalization",
    title: "Knowledge Discovery with RAG",
    description:
      'Enterprises are using Retrieval-Augmented Generation (RAG) to turn internal documents, PDFs, and policies into "chat-ready" knowledge bases. Employees can ask an internal AI agent questions about complex company data and receive accurate, cited answers instantly.',
    icon: BrainCircuit,
  },
];

export const DEFAULT_CORE_ADVANTAGES = [
  {
    title: "Speed",
    description: "Extremely fast; prototypes can be launched in hours or days.",
    icon: Zap,
    borderColor: "border-blue-100",
    iconWrapper: "bg-blue-50 text-(--primary,#3895d3)",
    dotColor: "bg-(--primary,#3895d3)",
  },
  {
    title: "Flexibility",
    description: "Limited to the platform’s pre-built templates and logic.",
    icon: SlidersHorizontal,
    borderColor: "border-emerald-100",
    iconWrapper: "bg-emerald-50 text-emerald-600",
    dotColor: "bg-emerald-600",
  },
  {
    title: "Security",
    description:
      "Reliability depends on the vendor’s global security standards.",
    icon: ShieldHalf,
    borderColor: "border-purple-100",
    iconWrapper: "bg-purple-50 text-purple-600",
    dotColor: "bg-purple-600",
  },
  {
    title: "Scalability",
    description: "May face performance bottlenecks as user volume grows.",
    icon: Maximize2,
    borderColor: "border-orange-100",
    iconWrapper: "bg-orange-50 text-orange-600",
    dotColor: "bg-orange-600",
  },
  {
    title: "Integration",
    description:
      "Best for standard tools like Slack and Gmail via pre-built connectors.",
    icon: Plug,
    borderColor: "border-amber-100",
    iconWrapper: "bg-amber-50 text-amber-600",
    dotColor: "bg-amber-600",
  },
];

export const RETAIL_CORE_ADVANTAGES = [
  {
    title: "Speed to Market",
    description: "Launch MVPs for new partner programs in hours or days.",
    icon: Timer,
    borderColor: "border-blue-100",
    iconWrapper: "bg-blue-50 text-(--primary,#3895d3)",
    dotColor: "bg-(--primary,#3895d3)",
  },
  {
    title: "Integration",
    description:
      "Easy connections to common SaaS tools like Slack or simple CRMs.",
    icon: Network,
    borderColor: "border-emerald-100",
    iconWrapper: "bg-emerald-50 text-emerald-600",
    dotColor: "bg-emerald-600",
  },
  {
    title: "Ownership & Cost",
    description: "Lower upfront cost but recurring monthly platform fees.",
    icon: Wallet,
    borderColor: "border-purple-100",
    iconWrapper: "bg-purple-50 text-purple-600",
    dotColor: "bg-purple-600",
  },
  {
    title: "Security",
    description:
      "Standard vendor security; good for non-sensitive internal tools.",
    icon: ShieldHalf,
    borderColor: "border-amber-100",
    iconWrapper: "bg-amber-50 text-amber-600",
    dotColor: "bg-amber-600",
  },
  {
    title: "Scalability",
    description:
      "May face performance lag as the number of retail partners grows.",
    icon: Scan,
    borderColor: "border-blue-100",
    iconWrapper: "bg-blue-50 text-(--primary,#3895d3)",
    dotColor: "bg-(--primary,#3895d3)",
  },
];

export const RURAL_CORE_ADVANTAGES = [
  {
    title: "Speed to Market",
    description: "Launch pilot programs for new rural territories in days.",
    icon: Zap,
    borderColor: "border-blue-100",
    iconWrapper: "bg-blue-50 text-(--primary,#3895d3)",
    dotColor: "bg-(--primary,#3895d3)",
  },
  {
    title: "Local Customization",
    description:
      "Local teams can quickly tweak forms and workflows without a dev team.",
    icon: MapPin,
    borderColor: "border-emerald-100",
    iconWrapper: "bg-emerald-50 text-emerald-600",
    dotColor: "bg-emerald-600",
  },
  {
    title: "Connectivity Logic",
    description:
      "Limited to platform-native offline modes which may be basic.",
    icon: WifiOff,
    borderColor: "border-purple-100",
    iconWrapper: "bg-purple-50 text-purple-600",
    dotColor: "bg-purple-600",
  },
  {
    title: "Security/Compliance",
    description:
      "Keep van stock, delivery timelines, and settlement records aligned across regions.",
    icon: ShieldHalf,
    borderColor: "border-amber-100",
    iconWrapper: "bg-amber-50 text-amber-600",
    dotColor: "bg-amber-600",
  },
  {
    title: "Legacy Integration",
    description: "Connects easily to modern SaaS (Google Sheets, WhatsApp).",
    icon: Database,
    borderColor: "border-amber-100",
    iconWrapper: "bg-amber-50 text-amber-600",
    dotColor: "bg-amber-600",
  },
];

export const ASSETS_TRACKING_CORE_ADVANTAGES = [
  {
    title: "Significant Cost Reduction",
    description:
      "By eliminating ghost assets (items lost but still taxed or insured) and preventing redundant purchases, businesses can save substantial capital.",
    icon: DollarSign,
    borderColor: "border-emerald-100",
    iconWrapper: "bg-emerald-50 text-emerald-600",
    dotColor: "bg-emerald-600",
  },
  {
    title: "Enhanced Operational Efficiency",
    description:
      "Employees spend zero time searching for tools, boosting productivity by up to 40%. Automated workflows like low-stock reordering further streamline operations.",
    icon: Settings,
    borderColor: "border-blue-100",
    iconWrapper: "bg-blue-50 text-(--primary,#3895d3)",
    dotColor: "bg-(--primary,#3895d3)",
  },
  {
    title: "Maximized Asset Utilization",
    description:
      "Analytics reveal idle equipment, enabling companies to redeploy underused assets and maximize ROI across locations.",
    icon: ChartColumn,
    borderColor: "border-purple-100",
    iconWrapper: "bg-purple-50 text-purple-600",
    dotColor: "bg-purple-600",
  },
  {
    title: "Extended Equipment Lifespan",
    description:
      "Proactive AI-driven maintenance can extend asset life by 20–40%, reducing the need for frequent capital replacements.",
    icon: Wrench,
    borderColor: "border-orange-100",
    iconWrapper: "bg-orange-50 text-orange-600",
    dotColor: "bg-orange-600",
  },
  {
    title: "Superior Security & Loss Prevention",
    description:
      "Real-time visibility and geofencing act as a virtual security guard, significantly reducing theft and improving recovery rates.",
    icon: ShieldCheck,
    borderColor: "border-emerald-100",
    iconWrapper: "bg-emerald-50 text-emerald-600",
    dotColor: "bg-emerald-600",
  },
  {
    title: "Future-Proof Compliance",
    description:
      "Tamper-proof blockchain records of maintenance and usage ensure seamless compliance with strict industry regulations.",
    icon: FileCheck,
    borderColor: "border-amber-100",
    iconWrapper: "bg-amber-50 text-amber-600",
    dotColor: "bg-amber-600",
  },
];

export const AI_CORE_ADVANTAGES = [
  {
    title: "Operational Efficiency",
    description:
      "Automation of routine data entry and analysis has led to significant productivity gains, with many enterprises reporting 20–40% improvements in task-level efficiency.",
    icon: Gauge ,
    borderColor: "border-blue-100",
    iconWrapper: "bg-blue-50 text-(--primary,#3895d3)",
    dotColor: "bg-(--primary,#3895d3)",
  },
  {
    title: "Enhanced Decision Intelligence",
    description:
      "Leaders now make choices backed by real-time anomaly detection and predictive forecasting, reducing the risk of human bias or intuition-based errors.",
    icon: Brain,
    borderColor: "border-emerald-100",
    iconWrapper: "bg-emerald-50 text-emerald-600",
    dotColor: "bg-emerald-600",
  },
  {
    title: "Scalable Innovation",
    description:
      "AI-assisted development tools allow teams to prototype and launch new software or product features faster than ever, drastically shortening the time-to-market.",
    icon: Rocket,
    borderColor: "border-purple-100",
    iconWrapper: "bg-purple-50 text-purple-600",
    dotColor: "bg-purple-600",
  },
];

export const SALES_TEAM_PAGE_DATA = {
  hero: {
    title: "Sales Team Automation",
    subtitle: "Let us tell you a little bit more about us",
    buttonText: "Book Demo",
    buttonHref: "/book-demo",
  },
  coreFunctionality: {
    title: "Core Functionality",
    subtitle:
      "Streamline the end-to-end sales cycle, from the first touchpoint to the final contract.",
    eyebrow: "How it works",
    imageSrc: "/salesfunctionality.webp",
    imageAlt: "Sales core functionality preview",
    features: [
      {
        title: "Lead Management & Routing",
        description:
          "Automation instantly captures leads from web forms, emails, and social media. It uses AI-driven scoring to rank leads based on their likelihood to convert and automatically routes them to the most appropriate sales representative based on territory or expertise.",
      },
      {
        title: "Pipeline & Deal Management",
        description:
          'Systems provide real-time visibility into the health of every deal. They automatically update opportunity stages based on buyer actions (like opening an email) and flag "at-risk" deals that have been stagnant for too long.',
      },
      {
        title: "Automated Communication (Cadences)",
        description:
          'Sales reps use pre-configured sequences for email, LinkedIn, and SMS follow-ups. These "cadences" ensure consistent outreach without manual tracking, with AI suggesting the optimal time to send messages for maximum engagement.',
      },
      {
        title: "Forecasting & Predictive Analytics",
        description:
          "Moving beyond spreadsheets, modern tools analyze historical data and current pipeline trends to predict revenue with high accuracy.",
      },
      {
        title: "Administrative Automation",
        description:
          "Features like auto-logging of calls and emails, AI-generated meeting summaries, and automated contact record creation eliminate hours of manual data entry each week.",
      },
    ],
  },
  contentCapabilities: {
    badge: "Section II",
    title: "Content Management Capabilities",
    subtitle:
      'Content is no longer just stored; it is strategically "activated" within the automation platform.',
    capabilities: DEFAULT_CONTENT_CAPABILITIES,
  },
  coreAdvantages: {
    eyebrow: "Core Advantages",
    title: "Unlocking Growth Potential",
    subtitle:
      "Choose the right automation setup to match team size, workflow complexity, and growth speed.",
    advantages: DEFAULT_CORE_ADVANTAGES,
  },
};

export const RETAIL_PARTNER_PAGE_DATA = {
  hero: {
    title: "Retail Partner App",
    subtitle:
      "Automating Downstream Sales activities and tracking seller activities",
    buttonText: "Book A Demo",
    buttonHref: "/book-demo",
  },
  coreFunctionality: {
    title: "Core Functionality",
    subtitle:
      "Built on self-service and real-time synchronization so retailers can manage orders and stock without constant manual intervention from sales reps.",
    eyebrow: "How it works",
    imageSrc: "/retailerfunctionality.webp",
    imageAlt: "Retail partner app functionality preview",
    features: [
      {
        title: "Real-Time Inventory & Catalog Management",
        description:
          'Retailers can view live stock levels across multiple warehouses and stores. This prevents "out-of-stock" frustrations and allows for back-in-stock alerts and visibility into item availability by specific location.',
      },
      {
        title: "Intelligent Ordering & Reordering",
        description:
          "Apps feature automated replenishment triggered when stock hits predefined thresholds. Advanced systems use AI for predictive replenishment, analyzing historical trends to suggest optimal order quantities.",
      },
      {
        title: "B2B-Specific Checkout & Financing",
        description:
          "Unlike B2C apps, partner apps support complex B2B payment methods, including buying on account, installment plans, and pay-by-loan. They also integrate CPQ (Configure, Price, Quote) tools for custom-configured products with variable pricing structures.",
      },
      {
        title: "Omnichannel Integration",
        description:
          "A unified experience where a retailer can research products on a desktop, place an order via the mobile app, and track fulfillment in real-time. This includes Click and Collect (BOPIS) for professional partners.",
      },
      {
        title: "Advanced Tracking & Logistics",
        description:
          "Integrated Order Management Systems (OMS) route orders to the most cost-effective warehouse. Retailers receive live GPS tracking for their deliveries and can manage returns or damaged goods directly through the app.",
      },
    ],
  },
  contentCapabilities: {
    badge: "Section II",
    title: "Content Management Capabilities",
    subtitle:
      'Content is no longer just stored; it is strategically "activated" within the automation platform.',
    capabilities: RETAIL_CONTENT_CAPABILITIES,
  },
  coreAdvantages: {
    eyebrow: "Core Advantages",
    title: "Built for Retail Partner Growth",
    subtitle:
      "Give retail partners self-service ordering while keeping downstream execution visible.",
    advantages: RETAIL_CORE_ADVANTAGES,
  },
};

export const RURAL_DEVELOPMENT_PAGE_DATA = {
  hero: {
    title: "Rural Distribution Management",
    subtitle: "Automating Downstream Sales activities for sub stockists",
    buttonText: "Book A Demo",
    buttonHref: "/book-demo",
  },
  coreFunctionality: {
    title: "Core Functionality",
    subtitle:
      'Designed to handle "The Last Mile" where traditional connectivity and logistics infrastructure face challenges.',
    eyebrow: "How it works",
    imageSrc: "/ruralfunctionality.webp",
    imageAlt: "Rural distribution management preview",
    features: [
      {
        title: "Offline-Ready Mobile Operations",
        description:
          'Built with an "offline-first" architecture for areas with spotty connectivity. Field agents can log sales, track inventory, and issue receipts without an active signal, then sync automatically once back online.',
      },
      {
        title: "Micro-Distribution & Van Sales",
        description:
          "Systems support mobile warehouses (vans or motorbikes) that sell directly to small village shops, including real-time van stock tracking and end-of-day cash reconciliation.",
      },
      {
        title: "Intelligent Route Optimization",
        description:
          "AI-driven mapping tools calculate efficient paths across unpaved or seasonal roads, accounting for local weather patterns and regional market days to maximize coverage and minimize fuel costs.",
      },
      {
        title: "Localized Credit & Payments",
        description:
          "Integration with local digital wallets and micro-financing platforms lets distributors extend credit to shopkeepers based on purchase history without formal bank collateral.",
      },
      {
        title: "Secondary Sales Visibility",
        description:
          'HQ can see stock moving from local distributors to individual village retailers (secondary sales), not just shipments to warehouses (primary sales), reducing "stock dumping" and keeping shelves stocked.',
      },
    ],
  },
  contentCapabilities: {
    badge: "Section II",
    title: "Content Management Capabilities",
    subtitle:
      "Content in rural platforms is increasingly visual and vernacular to bridge literacy and language divides.",
    capabilities: RURAL_CONTENT_CAPABILITIES,
  },
  coreAdvantages: {
    eyebrow: "Core Advantages",
    title: "Built for Last-Mile Distribution",
    subtitle:
      "Support sub-stockists and field teams across dispersed territories with reliable workflows.",
    advantages: RURAL_CORE_ADVANTAGES,
  },
};

export const ASSETS_TRACKING_PAGE_DATA = {
  hero: {
    title: "Asset Tracking System",
    subtitle:
      "Tracking & Monitoring of Asset Deployments at Retail outlets and dealers",
    buttonText: "Book A Demo",
    buttonHref: "/book-demo",
  },
  coreFunctionality: {
    title: "Core Functionalities of Modern Asset Tracking",
    subtitle:
      "Modern systems provide high-fidelity, real-time data and automate asset tracking workflows across locations.",
    eyebrow: "How it works",
    imageSrc: "/assetfunctionality.webp",
    imageAlt: "Asset tracking system preview",
    features: [
      {
        title: "Real-Time Precision Location Tracking",
        description:
          "Using GPS for outdoor tracking, RFID for bulk scanning, and Ultra-Wideband (UWB) or Bluetooth Low Energy (BLE) for indoor accuracy, teams can pinpoint asset locations reliably.",
      },
      {
        title: "IoT-Driven Condition Monitoring",
        description:
          "Smart sensors track asset condition—including temperature, humidity, vibration, and impact—for cold chains, retail displays, and equipment.",
      },
      {
        title: "AI-Powered Predictive Maintenance",
        description:
          "Analyze historical and live usage data to predict equipment issues early and schedule preventive maintenance before breakdowns occur.",
      },
      {
        title: "Geofencing and Automated Alerts",
        description:
          "Set virtual boundaries around sites and dealers to trigger instant alerts when assets move outside approved zones.",
      },
      {
        title: "Automated Lifecycle and Audit Management",
        description:
          "Track every stage from procurement and deployment to maintenance and retirement with audit-ready records.",
      },
      {
        title: "Automated Check-in/Check-out",
        description:
          "Log asset custody and handoffs via barcode or RFID scanning without manual paper logs.",
      },
    ],
  },
  contentCapabilities: {
    badge: "Section II",
    title: "Content Management Capabilities",
    subtitle:
      'Content is no longer just stored; it is strategically "activated" within the automation platform.',
    capabilities: DEFAULT_CONTENT_CAPABILITIES,
  },
  coreAdvantages: {
    eyebrow: "Core Advantages",
    title: "Unlocking Asset Value & Control",
    subtitle:
      "Maximize equipment uptime, prevent loss, and maintain audit-ready compliance across retail and dealer locations.",
    advantages: ASSETS_TRACKING_CORE_ADVANTAGES,
  },
};

export const AI_AND_INTELLIGENTS_PAGE_DATA = {
  hero: {
    title: "AI & Data Intelligence",
    subtitle:
      "Turning operational data and autonomous workflows into faster, smarter decisions",
    buttonText: "Book A Demo",
    buttonHref: "/book-demo",
  },
  coreFunctionality: {
    title: "Core Functionality",
    subtitle:
      'Move from descriptive "what happened" reports to predictive forecasts and automated "what to do next" actions.',
    eyebrow: "How it works",
    imageSrc: "/aifunctionality.webp",
    imageAlt: "AI and data intelligence preview",
    features: [
      {
        title: "Agentic AI & Autonomous Workflows",
        description:
          "AI agents plan and execute multi-step tasks across connected tools—such as updating records, triggering reorders, or routing escalations—with clear guardrails.",
      },
      {
        title: "Predictive vs. Generative Synergy",
        description:
          "Combine predictive models that forecast demand or churn with generative tools that draft summaries, outreach, and reports from those insights.",
      },
      {
        title: "Real-Time Data Fabric",
        description:
          "Unify live data across operational systems so analytics and AI models act on current information instead of stale batch exports.",
      },
    ],
  },
  contentCapabilities: {
    badge: "Section II",
    title: "Content Strategy & Activation",
    subtitle:
      'Content in 2025 is no longer static; it is hyper-personalized and multimodal, generated and distributed at a scale previously impossible for human teams.',
    capabilities: AI_AND_INTELLIGENCE_CONTENT_CAPABILITIES,
  },
  coreAdvantages: {
    eyebrow: "Core Advantages",
    title: "Unlocking Growth Potential.",
    subtitle:
      "The integration of data intelligence into 2025 business models provides several distinct competitive advantages:",
    advantages: AI_CORE_ADVANTAGES,
  },
};

export const ABOUT_US_PAGE_DATA = {
  hero: {
    title: "We help you grow your business",
    subtitle: "Let us tell you a little bit more about us",
  },
  overview: {
    paragraphs: [
      "SalesFusion helps CPG brands transform their Sales & Distribution Management, making operations more effective, efficient, and transparent.",
      "SalesFusion is a specialist in Distribution Automation, delivering an integrated Route-to-Market (RTM) solution tailored to evolving business needs.",
      "SalesFusion is committed to delivering next-generation Route-to-Market IT platforms with a strong focus on customer success and long-term growth.",
      "SalesFusion empowers sales and distribution teams with state-of-the-art IT automation systems that drive productivity and visibility.",
      "With SalesFusion’s solutions, customers achieve significant business benefits through end-to-end automation of the after-sales value chain, powered by advanced and reliable technology.",
    ],
  },
  experience: {
    title: "More than 15 Years of Experience",
    subtitle:
      "We work with ambitious industry leaders who are driven by success and partner with them to achieve exceptional and measurable outcomes.",
    stats: [
      {
        value: "100K",
        label: "Retail Outlets Covered",
        icon: Store,
      },
      {
        value: "55K+",
        label: "Towns & Cities Reached",
        icon: MapPinned,
      },
      {
        value: "₹26,471 Cr",
        label: "Brand Sales Revenue Managed",
        icon: Database,
      },
      {
        value: "726K+",
        label: "Daily Transactions Processed",
        icon: TrendingUp,
      },
    ],
  },
  team: {
    headingPrefix: "Our",
    highlightText: "Team",
    members: [
      {
        name: "Deepak Sah",
        role: "Founder & CEO",
        imageSrc: "/images/team/deepaksir.jpg",
      },
      {
        name: "Sachin Sah",
        role: "Founder & CTO",
        imageSrc: "/images/team/sachinsir.png",
      },
      {
        name: "Arjun Sah",
        role: "Founder & COO",
        imageSrc: "/images/team/arjunsir.png",
      },
    ],
  },
};

export const CAREER_PAGE_DATA = {
  hero: {
    title: "Believe in your vision. We believe in your success.",
    subtitle: "SalesFusion is home to top talent in software and operations.",
    buttonText: "join a team",
    buttonHref: "/book-demo",
  },
  features: [
    {
      title: "Unique Brand",
      description:
        "We have been in this space for the last 25+ years and effectively handling the Distribution domain with global brands.",
      icon: "/partner.webp",
      href: "/retail-partner-app",
    },
    {
      title: "Employer of Choice",
      description:
        "We are known for equal opportunities and employee-centric policies.",
      icon: "/asset.webp",
      href: "/asset-tracking-system",
    },
    {
      title: "Loyal Customers",
      description:
        "We have been providing end-to-end management for the distribution chains for a number of happy global customers.",
      icon: "/rural.webp",
      href: "/rural-distribution-management",
    },
    {
      title: "State-of-the-art Solutions",
      description:
        "We have always adopted the newest technology trends in the domain and digital space and delivered the best solutions to the customers.",
      icon: "/ai.webp",
      href: "/ai-and-data-intelligence",
    },
    {
      title: "One Stop Solution",
      description:
        "HEERA provides an ability to the customer to be taken care of for their plethora of requirements across the business value chain.",
      icon: "/ai.webp",
      href: "/ai-and-data-intelligence",
    },
  ],
  Vales :[
    {
    id: 1,
    title: "Senior Node.js Developer",
    postedDate: "15 Jan, 2026",
    href: "/career/senior-nodejs-developer",
  },
  {
    id: 2,
    title: "Junior Backend Developer",
    postedDate: "15 Jan, 2026",
    href: "/career/junior-backend-developer",
  },
  {
    id: 3,
    title: "Senior React Developer",
    postedDate: "15 Jan, 2026",
    href: "/career/senior-react-developer",
  },
  {
    id: 4,
    title: "Junior React Developer",
    postedDate: "15 Jan, 2026",
    href: "/career/junior-react-developer",
  },
  {
    id: 5,
    title: "Enterprise Sales Manager – SaaS",
    postedDate: "15 Jan, 2026",
    href: "/career/enterprise-sales-manager-saas",
  },
  {
    id: 6,
    title: "Operations & Admin Executive",
    postedDate: "15 Jan, 2026",
    href: "/career/operations-admin-executive",
  },
  {
    id: 7,
    title: "Data Analyst – BI & Reporting",
    postedDate: "15 Jan, 2026",
    href: "/career/data-analyst-bi-reporting",
  },
  {
    id: 8,
    title: "QA Engineer (Manual & Automation)",
    postedDate: "15 Jan, 2026",
    href: "/career/qa-engineer-manual-automation",
  },
  {
    id: 9,
    title: "Customer Care Executive (Manual & Automation)",
    postedDate: "25 Jan, 2026",
    href: "/career/customer-care-executive-manual-automation",
  },
  ],
};

export const CONTACT_US_PAGE_DATA = {
 hero: {
    title: "We’re Here to Help Your Business Grow.",
    subtitle: "Get in touch with our team to discuss your sales and distribution needs.",
  },
};

export const PARTNER_PAGE_DATA = {
 hero: {
    title: "We’re Here to Help Your Business Grow.",
    subtitle: "Get in touch with our team to discuss your sales and distribution needs.",
  },
};

export const ONBOARDING_MILESTONES = [
  {
    duration: "30 Days",
    bannerWidth: "w-[80%] sm:w-[35%] lg:w-[20%]",
    columns: [
      {
        heading: "Sales activities",
        items: [
          "Business plan for the current year",
          "Share partner profiling",
        ],
      },
      {
        heading: "Portal",
        items: [
          "User creation and persona",
          "Access to MyPortal",
          "Operations training",
        ],
      },
      {
        heading: "Initial enablement",
        items: [
          "Sales workshop",
          "Pre-sales workshop",
          "Order Lab and Demo kit",
        ],
      },
      {
        heading: "Kick-off meeting",
        items: [
          "Team alignment",
          "Onboarding plan preparation and signature (includes marketing plan)",
        ],
      },
    ],
  },
  {
    duration: "60 Days",
    bannerWidth: "w-[80%] sm:w-[40%]",
    columns: [
      {
        heading: "Sales activities",
        items: [
          "Engage in first sales opportunities",
          "Joint account planning",
        ],
      },
      {
        heading: "Marketing activities",
        items: ["Execute first marketing (lead generation) campaign"],
      },
      {
        heading: "Training and certification",
        items: [
          "Sales certified",
          "Pre-sales certified",
          "1st level of post-sales (ACFE) certified",
        ],
      },
      {
        heading: "1st Review with CSM",
        items: ["Review 30 days actions"],
      },
    ],
  },
  {
    duration: "90 Days",
    bannerWidth: "w-[80%] sm:w-[60%]",
    columns: [
      {
        heading: "Sales activities",
        items: ["Collaborative selling", "Celebrate first wins"],
      },
      {
        heading: "Marketing activities",
        items: [
          "1st joint blitz days",
          "Sales incentive launched",
          "Customer event",
        ],
      },
      {
        heading: "Post-sales enablement",
        items: ["Lab and Demo hands-on"],
      },
      {
        heading: "2nd Review with CSM",
        items: [
          "Review KPIs (pipeline and revenue achievement)",
          "Check accreditation",
        ],
      },
    ],
  },
  {
    duration: "6 Months",
    bannerWidth: "w-[80%]",
    columns: [
      {
        heading: "Sales activities",
        items: [
          "Collaborative selling",
          "Sales and pre-sales able to sell autonomously",
        ],
      },
      {
        heading: "Training and Certification",
        items: ["2nd level of post-sales (ACSE) certified"],
      },
      {
        heading: "Marketing activities",
        items: [
          "2nd joint blitz days",
          "Second wave of marketing campaigns",
        ],
      },
      {
        heading: "3rd Review with CSM",
        items: ["Review KPIs (pipeline and revenue achievement)"],
      },
    ],
  },
];
