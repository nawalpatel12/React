// src/data/solutionPagesData.js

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
    imageSrc: "/images/salesfunctionality.jpg",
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
      "The core of a 2025 partner app is built on self-service and real-time synchronization, allowing retailers to manage their business without constant manual intervention from sales reps.",
    eyebrow: "How it works",
    imageSrc: "/images/retail-partner-preview.jpg",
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
};

export const RURAL_DEVELOPMENT_PAGE_DATA = {
  hero: {
    title: "Rural Distribution Management",
    subtitle:
      "Automating Downstream Sales activities for sub stockists",
    buttonText: "Book A Demo",
    buttonHref: "/book-demo",
  },
  coreFunctionality: {
    title: "Core Functionality",
    subtitle:
      'The hallmark of a 2025 rural distribution system is its ability to handle "The Last Mile" where traditional infrastructure often fails.',
    eyebrow: "How it works",
    imageSrc: "/images/retail-partner-preview.jpg",
    imageAlt: "Retail partner app functionality preview",
    features: [
      {
        title: "Offline-Ready Mobile Operations",
        description:
          'Given rural connectivity gaps, apps in 2025 are designed with "offline-first" architecture. Field agents can log sales, track inventory, and issue receipts without an active signal; the data automatically syncs once they reach a "connected" zone.',
      },
      {
        title: "Micro-Distribution & Van Sales",
        description:
          "Systems support mobile warehouses (vans or motorbikes) that sell directly to small village shops. This includes real-time tracking of van stock and automated reconciliation of cash collected at the end of each day.",
      },
      {
        title: "Intelligent Route Optimization",
        description:
          "AI-driven mapping tools calculate the most efficient paths across unpaved or seasonal roads, accounting for local weather patterns and regional market days to maximize coverage and minimize fuel costs.",
      },
      {
        title: "Localized Credit & Payments",
        description:
          "Integration with rural-specific digital wallets and micro-financing platforms allows distributors to offer credit to small shopkeepers based on their purchase history, bypassing the need for formal bank collateral.",
      },
      {
        title: "Secondary Sales Visibility",
        description:
          'HQ can see exactly what is moving from the local distributor to the individual village retailer (secondary sales), rather than just knowing what they shipped to the warehouse (primary sales). This prevents "stock dumping" and ensures shelf availability.',
      },
    ],
  },

  
};
