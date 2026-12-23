/**
 * The site's business content, taken from shopcube.co.uk (services, the ten product
 * pages, hardware, partners and how-to). Wording is kept as published there, with
 * UK spelling. Pages read from here so every link and label stays in one place.
 */

/**
 * Pricing is hidden for now, not removed. Set this back to true to bring back the
 * pricing section and every link and button that points to it.
 */
export const SHOW_PRICING = false;

export const CONTACT_EMAIL = "info@shopcube.co.uk";
export const FOOD_SAFETY_URL = "/tempcheck";
export const STORY_URL = "/story";
export const CONSULTANT_GUIDE_URL =
  "/blog/what-is-a-food-safety-consultant-and-how-do-i-find-one";

/* ------------------------------------------------------------------ products */

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  text: string;
  included: string[];
  /** a photo from the landing page that shows this product, where there is one */
  img?: string;
  focus?: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "pos",
    name: "POS",
    tagline: "A fast, reliable till built for busy service.",
    text: "Manage dine-in, takeaway, delivery and pre-orders from one powerful restaurant EPOS system. Designed for busy kitchens and fast-paced service, with offline functionality to keep orders flowing even when your internet connection drops.",
    included: [
      "Table management with real-time bill splitting",
      "Instant Kitchen Order Ticket (KOT) printing",
      "Offline resilience & Sunmi hardware support",
      "Barcode, quick-cash and card integration",
    ],
    img: "/images/product-pos.jpg",
    focus: "15% 50%",
  },
  {
    slug: "payments",
    name: "Payments",
    tagline: "Direct Stripe payments, with zero order commission.",
    text: "Accept card payments on your website and at the till through a direct Stripe integration — no third-party aggregator skimming a cut of every order, just standard processing fees.",
    included: [
      "Direct Stripe integration, no middleman fees",
      "Card payments on web, till and kiosk",
      "Zero per-order commission from ShopCube",
      "PCI-compliant checkout, built in from day one",
    ],
    img: "/images/product-hardware.jpg",
    focus: "70% 50%",
  },
  {
    slug: "website",
    name: "Website",
    tagline: "A branded ordering site on your own domain.",
    text: "A fully branded online ordering site, hosted on your own custom domain, synced live with your till and menu. Update a menu or price once, and changes sync instantly across your website and till.",
    included: [
      "Custom domain (e.g. orders.yourbusiness.com)",
      "Menu stays in sync with the till automatically",
      "Mobile-friendly checkout with Stripe payments",
      "Table QR code ordering built in",
    ],
    img: "/images/product-website.jpg",
    focus: "40% 50%",
  },
  {
    slug: "kiosk",
    name: "Kiosk",
    tagline: "Self-service ordering that keeps queues moving.",
    text: "A self-service touchscreen ordering flow for counters and lobbies — customers browse, customise and pay without waiting on staff, and the order lands straight in the kitchen queue.",
    included: [
      "Self-service touchscreen checkout",
      "Orders route straight to the kitchen or till",
      "Upsell prompts and modifier selection built in",
      "Runs on standard Android tablets or kiosk hardware",
    ],
    img: "/images/product-kiosk.jpg",
    focus: "55% 50%",
  },
  {
    slug: "invoices",
    name: "Invoices",
    tagline: "Clean, automatic invoicing for every order.",
    text: "Every sale generates a proper invoice automatically — itemised, VAT-ready, and searchable from the back office, so you are never digging through till rolls at month end.",
    included: [
      "Automatic itemised invoices per order",
      "VAT breakdown ready for your accountant",
      "Searchable invoice history in the dashboard",
      "Exportable records for bookkeeping",
    ],
  },
  {
    slug: "marketing",
    name: "Marketing",
    tagline: "Reach customers directly, with no ad spend.",
    text: "Promote offers and menu updates straight to customers who have ordered from you before — direct, owned marketing instead of paying a commission-hungry aggregator for visibility.",
    included: [
      "Promote offers directly to past customers",
      "Menu and deal updates sync to your ordering site instantly",
      "No aggregator ad spend or pay-to-rank fees",
      "Built around the customers who already chose you",
    ],
  },
  {
    slug: "loyalty",
    name: "Loyalty",
    tagline: "Gift cards and repeat-visit rewards, built in.",
    text: "Sell and redeem gift cards across both your online store and physical till, and keep regulars coming back with rewards tracked automatically against their order history.",
    included: [
      "Gift cards sold and redeemed online or at the till",
      "Balances tracked and synced in real time",
      "Repeat-customer recognition at checkout",
      "No separate loyalty app or hardware needed",
    ],
  },
  {
    slug: "customer-directory",
    name: "Customer Directory",
    tagline: "One record of every customer who orders.",
    text: "A single, searchable directory of everyone who has ordered from you — contact details, order history and preferences in one place, shared across every site you run.",
    included: [
      "Centralised customer records across all sites",
      "Full order history per customer",
      "Searchable from the admin dashboard",
      "Feeds directly into marketing and loyalty tools",
    ],
  },
  {
    slug: "staff",
    name: "Staff",
    tagline: "PIN login and permissions for every role.",
    text: "Give every team member their own PIN login with permissions scoped to their role — front of house, kitchen, or manager — so the till only shows each person what they need.",
    included: [
      "Individual staff PIN logins",
      "Granular, role-based permissions per site",
      "Single login shared across every branch",
      "Full activity log by staff member",
    ],
  },
  {
    slug: "payroll",
    name: "Payroll",
    tagline: "Hours and shifts tracked straight from the till.",
    text: "Clock-in and clock-out activity captured automatically from till logins, giving you accurate hours worked per staff member ready to feed into payroll — no separate time clock needed.",
    included: [
      "Automatic clock-in/out from staff PIN logins",
      "Hours worked tracked per site and per role",
      "Exportable timesheets for payroll processing",
      "No separate time-clock hardware required",
    ],
  },
];

export const productHref = (slug: string) => `/products/${slug}`;

/* --------------------------------------------------------------- services */

export const SERVICES_INTRO =
  "ShopCube is more than just software. From importing your menu and setting up your system to training your team on the till, we're with you every step of the way. We don't just give you a login — we help get your business up and running with confidence.";

export const SERVICES: { id: string; title: string; short: string; when: "before" | "after"; text: string }[] = [
  {
    id: "menu-setup",
    title: "Menu setup & onboarding",
    short: "Categories, items, modifiers and allergens, live on day one.",
    when: "before",
    text: "We build out your categories, items, modifiers and allergen info before launch, so your menu is live and accurate on day one — across the till, the ordering site and the dashboard.",
  },
  {
    id: "hardware-setup",
    title: "Hardware & printer setup",
    short: "Tills and printers configured and tested before you open.",
    when: "before",
    text: "Guidance on POS terminals, receipt printers and kitchen printers — network, Bluetooth, or built-in — configured and tested against your actual till before you open.",
  },
  {
    id: "multi-site",
    title: "Multi-site rollout",
    short: "Site by site, with shared reporting and role-based access.",
    when: "after",
    text: "Running more than one location? We help you roll ShopCube out site by site, with shared reporting and role-based access for owners, managers and staff.",
  },
  {
    id: "staff-training",
    title: "Staff training",
    short: "A short, practical walkthrough for your team.",
    when: "before",
    text: "A short, practical walkthrough for your team — taking orders, running the till during service, and using the admin dashboard day to day.",
  },
  {
    id: "support",
    title: "Ongoing support",
    short: "Questions after launch? We're reachable and we respond.",
    when: "after",
    text: "Questions after launch, menu changes, or something not behaving the way you'd expect — we're reachable and we respond.",
  },
  {
    id: "custom-development",
    title: "Custom development",
    short: "Scoped custom work for how your business runs.",
    when: "after",
    text: "Need something specific to how your business runs — a workflow tweak, an integration, a reporting need? We take on scoped custom work outside the standard platform.",
  },
];

/* --------------------------------------------------------------- hardware */

export type Device = {
  name: string;
  text: string;
  specs: string[];
  img: string;
  badge?: string;
  configs?: string[];
};

export type HardwareCategory = {
  id: string;
  name: string;
  text: string;
  devices: Device[];
};

const hw = (file: string) => `/images/hardware/${file}.jpg`;

export const HARDWARE_INTRO =
  "ShopCube works with a full line of Android POS hardware, from handheld order terminals and kitchen displays to self-service kiosks and counter tills. Below is the equipment we supply and install as part of your setup — get in touch for pricing on any model.";

export const HARDWARE: HardwareCategory[] = [
  {
    id: "handheld",
    name: "Handheld",
    text: "Pocket-sized Android order terminals for tableside ordering and counter service.",
    devices: [
      {
        name: "Swift 3",
        text: "A compact handheld till with RGB status LED and built-in label/receipt printing.",
        specs: [
          '6.75" 720×1600 display',
          "Octa-core, 4GB + 32GB (NFC option)",
          "Android 15, Wi-Fi + Bluetooth + 4G LTE + GPS",
        ],
        img: hw("swift3"),
      },
      {
        name: "Swift 2 Pro",
        text: "High-speed built-in thermal printer for tableside order-and-print service.",
        specs: [
          '6.5" 720×1600 display',
          "Octa-core, 4GB + 32GB (NFC option)",
          "Printer up to 100mm/s, 58mm paper width",
        ],
        img: hw("swift2pro"),
      },
      {
        name: "Swift 1 Pro",
        text: "An award-winning handheld family with a charging dock and optional payment module.",
        specs: [
          '6.5" 720×1600 display',
          "Octa-core, 4GB + 32GB (NFC option)",
          "Charging dock and strap included",
        ],
        img: hw("swift1pro"),
        badge: "Award winner",
      },
    ],
  },
  {
    id: "kitchen-display",
    name: "Kitchen Display",
    text: "Large all-in-one screens for the pass and prep stations, wired or PoE-powered.",
    devices: [
      {
        name: "Penguin 1 Series",
        text: 'A 21.5" or 15.6" kitchen display with optional PoE++ power over a single cable.',
        specs: [
          '21.5" or 15.6", 1920×1080',
          "Octa-core, 6GB + 64GB",
          "Wi-Fi 6, Bluetooth 5.4, PoE optional",
        ],
        img: hw("penguin1"),
      },
      {
        name: "Penguin 1 Pro Series",
        text: "The higher-spec Pro line for busy kitchens, with faster cores and more memory.",
        specs: [
          '21.5" or 15.6", 1920×1080',
          "Octa-core, 8GB + 128GB",
          "Wi-Fi 6E, Bluetooth 6.0, PoE++",
        ],
        img: hw("penguin1pro"),
      },
    ],
  },
  {
    id: "mobile-computer",
    name: "Mobile Computer",
    text: "A rugged handheld for stock checks, deliveries and roaming service.",
    devices: [
      {
        name: "Lark 1",
        text: "A drop-tested rugged handheld with a barcode scanner and all-day battery.",
        specs: [
          '6.5" 720×1600 display',
          "IP68, 1.5m drop tested",
          "1D/2D scanner, 13MP rear camera",
        ],
        img: hw("lark1"),
        badge: "iF Design Award",
      },
    ],
  },
  {
    id: "desktop",
    name: "Desktop",
    text: "Counter-top tills in single, dual and dual-large-display configurations.",
    devices: [
      {
        name: "Swan 4",
        text: "Our best-selling counter till, in single, dual and dual-large-display builds.",
        specs: [
          '15.6" Full HD main display',
          "6GB RAM + 64GB ROM",
          "Wi-Fi 6, Bluetooth 5.4, Gigabit Ethernet",
        ],
        img: hw("swan4"),
        badge: "Hot selling",
        configs: [
          "Single display",
          'Dual display (8.7" CFD)',
          'Dual large display (15.6" CFD)',
        ],
      },
      {
        name: "Swan 1 Pro",
        text: 'A slim award-winning till with an optional 10.1" customer-facing display.',
        specs: [
          '15.6" Full HD + 10.1" CFD option',
          "Octa-core, 4GB + 64GB",
          "Wi-Fi 6, Bluetooth 5.3",
        ],
        img: hw("swan1pro"),
        badge: "iF Design Award",
      },
      {
        name: "Swan 2 Pro",
        text: 'A Red Dot award-winning till with a 15.6" or 10.1" customer-facing display.',
        specs: [
          '15.6" Full HD main display',
          "6GB RAM + 64GB ROM",
          "Wi-Fi 6, Bluetooth 5.4, NFC",
        ],
        img: hw("swan2pro"),
        badge: "Red Dot winner",
      },
      {
        name: "Swan 2 Pro (Printer)",
        text: "The Swan 2 Pro with an 80mm thermal printer built into the base.",
        specs: [
          "80mm printer, up to 250mm/s",
          "6GB RAM + 64GB ROM",
          "Wi-Fi 6, Bluetooth 5.4, MSR reader",
        ],
        img: hw("swan2proprinter"),
      },
      {
        name: "Swan 3 Pro",
        text: "The higher-spec Swan 3 with a faster processor and larger storage option.",
        specs: [
          '15.6" main display, 10.1" CFD option',
          "Octa-core, up to 8GB + 128GB",
          "Wi-Fi 6, Bluetooth 5.4, in-screen NFC option",
        ],
        img: hw("swan3pro"),
      },
      {
        name: "Swan 3",
        text: "A balanced counter till with the same display options as the Swan 3 Pro.",
        specs: [
          '15.6" main display, 10.1" CFD option',
          "Octa-core, 6GB + 64GB",
          "Wi-Fi 6, Bluetooth 5.4, in-screen NFC option",
        ],
        img: hw("swan3"),
      },
    ],
  },
  {
    id: "tablet",
    name: "Tablet",
    text: "Fold-down tablet tills that pack away flat when the counter needs the space.",
    devices: [
      {
        name: "Falcon 1 Pro",
        text: 'A folding tablet till with a 3.97" customer-facing display built into the base.',
        specs: [
          '10.95" display + 3.97" CFD',
          "Octa-core, 4GB + 64GB",
          "Wi-Fi 6, Bluetooth 5.4",
        ],
        img: hw("falcon1pro"),
      },
      {
        name: "Falcon 2",
        text: "An award-winning fold-flat tablet till with a printer dock and wireless printing.",
        specs: [
          '10.95" display',
          "Octa-core, up to 8GB + 128GB",
          "4G LTE option, GPS, NFC",
        ],
        img: hw("falcon2"),
        badge: "Red Dot winner",
      },
      {
        name: "Falcon 2 Max",
        text: "The larger-screen Falcon, built for queues and self-order counters.",
        specs: [
          '12.6" display',
          "Octa-core, up to 8GB + 128GB",
          "4G LTE option, GPS, NFC",
        ],
        img: hw("falcon2max"),
        badge: "iF Design Award",
      },
    ],
  },
  {
    id: "kiosk",
    name: "Self-Service Kiosk",
    text: "Floor-standing and wall-mounted kiosks for self order and queue-busting.",
    devices: [
      {
        name: "Heron 1",
        text: 'A 23.8" self-order kiosk with a built-in printer, on a floor stand, pedestal or wall mount.',
        specs: [
          '23.8" 1080×1920 display',
          "6GB RAM + 64GB ROM",
          "80mm printer, up to 250mm/s",
        ],
        img: hw("heron1"),
      },
      {
        name: "Heron 1 mini",
        text: "The pedestal and wall-mount Heron, sized for tighter counters and queue lines.",
        specs: [
          '15.6" 1080×1920 display',
          "6GB RAM + 64GB ROM",
          "Wi-Fi 6, Bluetooth 5.4, 1D/2D scanner",
        ],
        img: hw("heron1mini"),
        badge: "Red Dot winner",
      },
    ],
  },
  {
    id: "signage",
    name: "Interactive Display Signage",
    text: "Multi-purpose screens for menus, promotions and wayfinding.",
    devices: [
      {
        name: "Crane 1",
        text: 'A multi-purpose display stand available in 16", 21.5" and 27" screen sizes.',
        specs: [
          '16" / 21.5" / 27" options',
          "Octa-core, up to 8GB + 128GB",
          "Wi-Fi 6, Bluetooth 5.3",
        ],
        img: hw("crane1"),
      },
    ],
  },
];

/* --------------------------------------------------------------- partners */

export const PARTNERS_INTRO =
  "Hospitality and retail businesses rely on more than software. The ShopCube Partner Network connects merchants with vetted UK food safety & ops consultants and wholesale grocery and food item suppliers—such as rice companies, dry-goods wholesalers, and fresh produce distributors—selling directly to restaurants.";

export const CONSULTANT_TRACK = {
  text: "Built for independent food safety specialists, hospitality launch advisors, and retail operations agencies helping UK operators open confidently, streamline kitchen and floor routines, and maintain 5-star hygiene standards.",
  who: [
    "Food Safety & HACCP Advisors",
    "EHO Readiness Auditors",
    "Hospitality Launch Consultants",
    "Retail Operations Specialists",
  ],
  whoIcons: ["food-safety", "shield", "store", "vendor"],
  points: [
    { icon: "consultant", title: "Warm introductions", text: "UK restaurants, takeaways, cafés and independent retailers" },
    { icon: "marketing", title: "Co-marketing", text: "Operational guides, launch checklists and spotlights" },
    { icon: "eye", title: "Shared visibility", text: "Across POS, online ordering and the Food & Safety app" },
    { icon: "checklist", title: "Practical alignment", text: "Pre-opening audits, HACCP rollouts and multi-site expansion" },
  ],
  benefits: [
    "Warm introductions to UK restaurants, takeaways, cafés, and independent retailers",
    "Co-marketing through ShopCube operational guides, launch checklists, and spotlights",
    "Shared visibility across ShopCube POS, online ordering, and the Food & Safety app",
    "Practical alignment for pre-opening audits, HACCP rollouts, and multi-site expansion",
  ],
};

export const VENDOR_TRACK = {
  text: "Built for wholesale grocery and food item suppliers—for example, a rice company, spice & oil wholesaler, fresh produce farm, butcher, dairy supplier, or food packaging distributor—who want to join as a supplier and sell their products directly to restaurants on ShopCube.",
  who: [
    "Rice & Grain Companies",
    "Spices, Oils & Dry Goods",
    "Fresh Produce, Meat & Dairy",
    "Drinks & Food Packaging",
  ],
  whoIcons: ["sack", "box", "leaf", "cup"],
  points: [
    { icon: "vendor", title: "Sell direct", text: "Rice, flour, spices, oils, produce, meat or dairy, straight to restaurants" },
    { icon: "sync", title: "Repeat bulk orders", text: "Hospitality buyers restocking kitchens across UK venues" },
    { icon: "tag", title: "Show your range", text: "Pack sizes, minimum order quantities and delivery coverage" },
    { icon: "consultant", title: "Direct onboarding", text: "With our UK team. Food and grocery supply only" },
  ],
  benefits: [
    "Sell wholesale groceries and food items—such as rice, flour, spices, oils, produce, meat, or dairy—directly to ShopCube restaurants",
    "Connect with hospitality buyers actively ordering repeat bulk kitchen stock across UK venues",
    "Highlight pack sizes, minimum order quantities, and regional delivery coverage to operators",
    "Direct commercial onboarding with our UK team—strictly for food & grocery supply (no card machine resellers)",
  ],
};

export const PARTNER_PLATFORM: { title: string; text: string }[] = [
  {
    title: "Till POS & KDS",
    text: "Android tills, tableside handhelds, and kitchen display screens synced in real time across front of house and the pass.",
  },
  {
    title: "Direct Web Store",
    text: "Commission-free online ordering with live menu, modifier, allergen, and delivery-zone sync.",
  },
  {
    title: "Admin & Reporting",
    text: "Multi-site back office for central catalogue updates, supplier delivery records, staff roles, and trading reports.",
  },
  {
    title: "Food & Safety",
    text: "Digital fridge, freezer, delivery temperature, and hygiene logs built for UK EHO readiness.",
  },
];

export const PARTNER_STEPS: { title: string; text: string }[] = [
  {
    title: "Submit your partner profile",
    text: "Complete the Consultant or Vendor/Supplier form with your coverage, UK company details, and services or wholesale food range.",
  },
  {
    title: "Direct review & alignment call",
    text: "Our UK partnerships team reviews every submission personally and aligns on regional coverage, product range, and merchant fit.",
  },
  {
    title: "Connect with ShopCube restaurants",
    text: "Start receiving warm introductions to restaurants and food retailers looking for trusted compliance advisors or reliable wholesale stock.",
  },
];

export const PARTNER_FAQ: { q: string; a: string }[] = [
  {
    q: "Is there a fee to join the ShopCube Partner Network?",
    a: "No. Applying and holding a partner profile is free for both consultants and wholesale food suppliers. Commercial terms for specific programmes are agreed transparently during onboarding.",
  },
  {
    q: "What kind of suppliers can join the Vendor Partner track?",
    a: "Wholesale grocery and food item suppliers—for example, a rice company, grain or flour merchant, spice and sauce wholesaler, fresh produce supplier, butcher, dairy wholesaler, beverage distributor, or catering packaging supplier. We do not onboard card machine or payment terminal suppliers through this track.",
  },
  {
    q: "How does a rice or food wholesaler sell to restaurants through ShopCube?",
    a: "Once your supplier profile is approved, we introduce and connect your wholesale range (such as bulk 10kg/20kg rice sacks, cooking oils, or fresh produce) with hospitality and retail venues on ShopCube in your delivery areas.",
  },
  {
    q: "Do consultants need technical or software skills?",
    a: "Not at all. Consultants focus on operational, compliance, and business advice—such as HACCP setup, EHO preparation, venue launches, and staff training—while ShopCube handles software setup and support.",
  },
];

/** The reseller track: only what has been agreed so far, with no terms or rates. */
export const RESELLER_TRACK = {
  title: "Grow your business with ShopCube.",
  text: "Introduce ShopCube's business solutions to your customers and build new opportunities as a reseller.",
  cta: "Join as a reseller",
  href: "/partners/resellers",
  img: "/images/partner-reseller.jpg",
};

/** shopcube.co.uk/partners/consultants */
export const CONSULTANT_PAGE = {
  intro:
    "Work alongside ShopCube to help UK hospitality and retail merchants launch new venues, tighten kitchen and store workflows, and maintain 5-star food hygiene and allergen compliance.",
  who: [
    "Food Safety & HACCP Consultants",
    "Former EHO / FHRS Mock Auditors",
    "Allergen & Natasha’s Law Advisors",
    "Restaurant Launch & Kitchen Ops Consultants",
    "Multi-Site Hospitality Advisors",
    "Independent Retail Ops Specialists",
  ],
  solo: "Whether you advise independent sites in one region or run a UK-registered consultancy nationwide, tailor your profile below.",
  collaborate: [
    {
      title: "Qualified merchant introductions",
      text: "Hospitality and retail operators launching new sites, expanding branches, or preparing for an EHO visit regularly ask us for trusted local consultants.",
    },
    {
      title: "Digital compliance that sticks",
      text: "Pair your HACCP plans and training with ShopCube Food & Safety so fridge logs, cleaning schedules, and allergen records stay audit-ready between visits.",
    },
    {
      title: "Co-marketing & practical guides",
      text: "Contribute UK hospitality or retail insights to ShopCube guides and get featured in front of independent business owners looking for hands-on advice.",
    },
  ],
  guide: {
    title: "Why Do Restaurants Need a Food Safety Consultant?",
    text: "From HACCP compliance and allergen controls to preparing for EHO inspections, a qualified consultant helps hospitality operators avoid costly disruptions. Read our UK guide on what consultants do and how operators find and vet the right one.",
  },
  after: [
    {
      title: "Profile & region check",
      text: "We review your industry focus, areas covered, and services within 2 working days.",
    },
    {
      title: "Short alignment call",
      text: "A 15-minute intro with our UK team to align on referral criteria and client sectors.",
    },
    {
      title: "Active partner listing",
      text: "Start receiving direct merchant introductions and Food & Safety onboarding support.",
    },
  ],
};

/** shopcube.co.uk/partners/vendors */
export const VENDOR_PAGE = {
  intro:
    "Join as a wholesale grocery or food item supplier—for example, a rice company, dry-goods wholesaler, fresh produce distributor, or meat and dairy supplier—and sell directly to restaurants and food businesses on ShopCube.",
  note: "This partner track is strictly for wholesale grocery and food item supply—not card machine or payment terminal suppliers.",
  glance: [
    {
      label: "Staples & Grains",
      text: "Basmati rice, flour, pulses, oils & spices",
    },
    {
      label: "Fresh & Chilled",
      text: "Produce, herbs, meat, poultry, fish & dairy",
    },
    { label: "Who Buys", text: "UK restaurants, takeaways, cafés & grocers" },
    { label: "Note", text: "Food & grocery supply only (no card machines)" },
  ],
  whoText:
    "For example, if you run a rice company or wholesale food distributor, you can join as a supplier on ShopCube and supply kitchens directly with recurring bulk orders.",
  categories: [
    {
      title: "Rice, Grains & Dry Goods",
      text: "For example, a rice company, flour mill, lentil & pulse importer, spice merchant, or cooking oil wholesaler supplying bulk 10kg–25kg sacks to restaurant kitchens.",
    },
    {
      title: "Fresh Produce, Meat & Dairy",
      text: "Greengrocers, local farms, halal & specialist butchers, fishmongers, cheese & milk wholesalers delivering fresh ingredients to restaurants and cafés.",
    },
    {
      title: "Drinks, Bakery & Frozen Stock",
      text: "Soft drinks wholesalers, coffee roasters, commercial bakeries, desserts, and frozen food suppliers serving independent takeaways and dining venues.",
    },
    {
      title: "Packaging & Kitchen Consumables",
      text: "Eco takeaway boxes, foil containers, paper bags, allergen stickers, and cleaning supplies ordered alongside weekly food stock.",
    },
  ],
  flow: [
    {
      title: "Share your wholesale product list",
      text: "Tell us what food or grocery items you supply—for example, rice varieties, pack sizes, minimum orders, and delivery regions.",
    },
    {
      title: "Supplier & coverage review",
      text: "Our team checks regional demand across ShopCube restaurants and confirms delivery logistics and trade terms.",
    },
    {
      title: "Start selling to restaurants",
      text: "Get connected with hospitality kitchens and independent food retailers ordering recurring wholesale stock.",
    },
  ],
};

/* ----------------------------------------------------------------- how-to */

/**
 * The tutorial list from shopcube.co.uk/how-to. Every video there is marked
 * "Coming soon", so none of these has a video yet; add `video` when one goes live.
 */
export type Tutorial = { title: string; text: string; video?: string };

export const HOWTO_INTRO =
  "Quick walkthroughs covering the day-to-day — editing your menu, taking orders, setting up modifiers, delivery zones, and more. New videos are added as they go live.";

export const HOWTO: { id: string; name: string; items: Tutorial[] }[] = [
  {
    id: "getting-started",
    name: "Getting started",
    items: [
      {
        title: "Dashboard tour",
        text: "A walkthrough of the admin dashboard — where everything lives and how it fits together.",
      },
      {
        title: "Adding staff & PIN logins",
        text: "Create staff accounts, assign roles, and set up PIN login for the till.",
      },
      {
        title: "Printer & hardware setup",
        text: "Connect receipt and kitchen printers to your till over network or Bluetooth.",
      },
    ],
  },
  {
    id: "store-settings",
    name: "Store settings",
    items: [
      {
        title: "Store details & logo",
        text: "Edit your store name, address, contact info, and upload your logo.",
      },
      {
        title: "Online presence & custom domain",
        text: "Set your ordering URL slug, connect a custom domain, and edit SEO details.",
      },
      {
        title: "Payment methods",
        text: "Turn on online card payments, cash-to-driver, and call-to-pay for your store.",
      },
      {
        title: "Delivery radius & postcode",
        text: "Set your store's postcode and how far you deliver, in Store Settings.",
      },
      {
        title: "Opening hours",
        text: "Set opening and closing times for each day of the week.",
      },
      {
        title: "Pre-order settings",
        text: "Let customers order ahead — set the minimum lead time and how far in advance.",
      },
      {
        title: "Order notifications & review requests",
        text: "Get emailed when new orders come in, and set your Google review link.",
      },
      {
        title: "Reservation settings",
        text: "Require approval, take deposits, set cancellation windows and max party size.",
      },
      {
        title: "Gift card settings",
        text: "Turn gift cards on or off for your store and set how long they stay valid.",
      },
      {
        title: "Advanced: features & payments (Super Admin)",
        text: "Toggle per-store features and configure Stripe keys — Super Admin only.",
      },
    ],
  },
  {
    id: "menu-management",
    name: "Menu management",
    items: [
      {
        title: "Editing your menu",
        text: "Add, reorder, and organise categories and items across your menu.",
      },
      {
        title: "Adding a new item",
        text: "Create a menu item with pricing, photos, descriptions, and availability.",
      },
      {
        title: "Setting up modifiers",
        text: "Build modifier groups — sizes, add-ons, spice levels — and attach them to items.",
      },
      {
        title: "Gift cards",
        text: "Set up gift card products and redeem them at the till or online.",
      },
    ],
  },
  {
    id: "orders-service",
    name: "Orders & service",
    items: [
      {
        title: "Taking orders on the till",
        text: "Ring up an order, apply modifiers and discounts, and take payment.",
      },
      {
        title: "Online ordering site",
        text: "How customers order from your branded ordering site, from menu to checkout.",
      },
      {
        title: "Table QR ordering",
        text: "Set up table QR codes so customers can order straight from their seat.",
      },
      {
        title: "Kitchen Display Screen (KDS)",
        text: "How tickets flow from order to kitchen screen, and marking items ready.",
      },
      {
        title: "Delivery zones & charges",
        text: "Configure delivery areas, distance-based charges, and minimum order values.",
      },
      {
        title: "Table reservations",
        text: "Take bookings, manage deposits, and view the day’s reservations at a glance.",
      },
    ],
  },
  {
    id: "reporting",
    name: "Reporting & admin",
    items: [
      {
        title: "Sales reports",
        text: "Read your daily, weekly, and item-level sales reports from the dashboard.",
      },
    ],
  },
];

/* ------------------------------------------------------------ food safety */

/** shopcube.co.uk/tempcheck */
export const FOOD_SAFETY = {
  title: "Food safety compliance,",
  muted: "without the paperwork.",
  intro:
    "Say goodbye to paper logs. Food & Safety makes digital temperature monitoring, food safety checks and cleaning schedules simple, letting your kitchen team manage everything in a few taps from a phone or tablet.",
  today: [
    {
      id: "temperature",
      title: "Temperature logging",
      text: "Fridge, freezer, delivery and cooking temperatures, logged in seconds against the parameters you set.",
    },
    {
      id: "checks",
      title: "Daily checks",
      text: "Opening, closing and monthly checks, plus cooling and hot-hold reminders, all in one checklist.",
    },
    {
      id: "sites",
      title: "Site & staff management",
      text: "Super admins invite site admins, who manage their own site’s schedules and checks — nothing crosses over.",
    },
    {
      id: "reports",
      title: "Logs & reports",
      text: "Pick any date and see everything logged that day. Super admins can generate reports across sites.",
    },
  ],
  proIntro:
    "We're building out a full business-management layer — photo evidence on every check, automated reminders, and a web/desktop portal for running compliance across every site you own.",
  pro: [
    { icon: "camera", title: "Photo evidence", text: "Attach a photo to any check — broken equipment, proof of corrective action." },
    { icon: "bell", title: "Automated reminders", text: "Cooling and hot-hold reminders that fire on their own, plus cleaning-task alerts." },
    { icon: "multi-site", title: "Food & Safety Pro portal", text: "A full business-management layer — multiple locations, equipment registries, and dashboards." },
    { icon: "offline", title: "Offline & desktop access", text: "Log checks with no signal and sync later, or manage everything from a laptop." },
    { icon: "eye", title: "Oversight dashboards", text: "See what hasn’t been completed today, this week, or this month — across every site." },
    { icon: "document", title: "Training & compliance docs", text: "Certificates, HACCP procedures and food safety manuals, kept current across every site." },
  ],
  cta: {
    title: "Ready when your next EHO inspection is.",
    text: "See how Food & Safety fits your kitchen's routine — no obligation, just a proper look.",
  },
};

/* ------------------------------------------------------------------ story */

/** shopcube.co.uk/story: one order followed through the platform. */
export const STORY = {
  title: "One order. Three systems.",
  muted: "Zero re-typing.",
  intro:
    "What actually happens when a table orders — from the till, to the kitchen, to the dashboard your manager checks at the end of the night.",
  steps: [
    {
      id: "till",
      label: "Point of sale",
      title: "The order starts at the till",
      text: "Dine-in, takeaway or delivery — a server taps it in, it routes straight to the kitchen, and the receipt prints itself. No separate system to keep in sync.",
    },
    {
      id: "phone",
      label: "Online ordering",
      title: "Or it starts on a phone",
      text: "The same menu, live on your branded ordering site. A customer orders from their table via QR code or from home for delivery — it lands in the same queue as a till order.",
    },
    {
      id: "dashboard",
      label: "Admin dashboard",
      title: "Every order rolls up automatically",
      text: "Revenue, live orders, staff, delivery zones — one dashboard across every site, updated the moment an order comes in. No end-of-day reconciling.",
    },
    {
      id: "safety",
      label: "Food & Safety",
      title: "And the kitchen stays compliant, separately",
      text: "Fridge and delivery temperatures, cleaning schedules, opening checks — logged on the same kind of tablet, ready for whenever an inspector asks.",
    },
  ],
  cta: {
    title: "Ready to see it running your service?",
    text: "Everything on this page is a real product, not a mockup of an idea. Get in touch and we’ll walk you through it on your own menu.",
  },
};

/* ------------------------------------------------------------------- blog */

export const BLOG_INTRO = {
  title: "Practical guides for",
  muted: "hospitality & retail operators.",
  text: "Field notes on food safety compliance, smooth service workflows, and running resilient independent venues across the UK.",
};

/** A block of an article: running text, a labelled list, or the partner call-out. */
export type PostBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; icon?: string; items: { title: string; text: string }[] }
  | { kind: "partner" };

export type Post = {
  slug: string;
  kind: string;
  title: string;
  summary: string;
  /** ISO date, shown in UK style */
  date: string;
  minutes: number;
  sections: { id: string; title: string; icon: string; blocks: PostBlock[] }[];
  next: { title: string; text: string };
};

/** shopcube.co.uk/blog — wording kept as published. */
export const POSTS: Post[] = [
  {
    slug: "what-is-a-food-safety-consultant-and-how-do-i-find-one",
    kind: "Guide",
    title: "What Is a Food Safety Consultant, and How Do I Find One?",
    summary:
      "A UK restaurant owner's guide to what food safety consultants do, when you need one, and how to vet one properly.",
    date: "2026-08-12",
    minutes: 8,
    sections: [
      {
        id: "what",
        title: "What Is a Food Safety Consultant?",
        icon: "consultant",
        blocks: [
          {
            kind: "p",
            text: "A food safety consultant is an independent compliance and hygiene specialist who helps restaurants, takeaways, cafés, bakeries, and food retailers build practical systems that keep food safe and satisfy UK regulatory standards. Rather than waiting for an Environmental Health Officer (EHO) to spot a problem during an unannounced visit, a consultant works alongside your kitchen and management team to put preventative controls in place before service begins.",
          },
          {
            kind: "p",
            text: "In the UK, food businesses must comply with retained food hygiene regulations, the Food Standards Agency (FSA) Safer Food, Better Business framework or a bespoke Hazard Analysis and Critical Control Point (HACCP) plan, and strict allergen labelling rules including Natasha's Law for prepacked for direct sale (PPDS) items. A consultant translates those legal duties into clear, repeatable routines your brigade can actually follow during a busy Friday night service.",
          },
          { kind: "p", text: "Day-to-day, their work typically covers four core areas:" },
          {
            kind: "list",
            items: [
              {
                title: "HACCP design and documentation",
                text: "Identifying biological, chemical, physical, and allergenic hazards across receiving, storage, prep, cooking, cooling, and hot-holding.",
              },
              {
                title: "Mock hygiene audits",
                text: "Inspecting your premises through the eyes of a local authority EHO, scoring structural hygiene, cleaning schedules, pest control, and record-keeping.",
              },
              {
                title: "Allergen management",
                text: "Auditing ingredient matrices, cross-contamination controls in prep areas, and how front-of-house staff handle customer allergen enquiries.",
              },
              {
                title: "FSA & EHO inspection readiness",
                text: "Helping operators prepare for Food Hygiene Rating Scheme (FHRS) inspections or guiding rapid corrective action after a low rating or improvement notice.",
              },
            ],
          },
        ],
      },
      {
        id: "why",
        title: "Why Restaurants & Food Businesses Need One",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            text: "Running a kitchen leaves little spare time to interpret shifting guidance from the Food Standards Agency or Trading Standards. Yet the financial and reputational stakes of getting compliance wrong are severe. A single Hygiene Emergency Prohibition Notice can shut a venue overnight, while prosecution for allergen failures or poor hygiene carries unlimited fines and personal liability for directors.",
          },
          {
            kind: "p",
            text: "Even when a venue stays open, dropping from a 5 to a 2 or 1 on the Food Hygiene Rating sticker immediately erodes customer trust. Diners check ratings on Google, delivery marketplaces, and the FSA portal before booking a table or placing an online order. Recovering from a public hygiene dip costs far more in lost covers and marketing than investing proactively in expert guidance.",
          },
          {
            kind: "p",
            text: "Good food safety consulting also improves kitchen efficiency rather than slowing it down. Experienced specialists look at how raw and ready-to-eat prep flows through your kitchen, eliminate redundant paperwork, and train supervisors and line cooks in plain English. When every team member understands why temperature checks, colour-coded boards, and stock rotation matter, audits stop feeling like a last-minute scramble and become part of a well-run service.",
          },
        ],
      },
      {
        id: "signs",
        title: "Key Signs Your Business Needs a Consultant",
        icon: "eye",
        blocks: [
          {
            kind: "p",
            text: "You do not need a permanent compliance department to justify bringing in outside expertise. Most independent operators engage a food safety consultant around specific inflection points where risk increases or existing habits stop scaling:",
          },
          {
            kind: "list",
            items: [
              {
                title: "Opening a new venue or dark kitchen",
                text: "Reviewing kitchen layout, handwashing stations, extraction, and drainage before fit-out finishes prevents expensive retrospective building changes once the local council inspects.",
              },
              {
                title: "Scaling from one site to multiple branches",
                text: "What works informally when the owner is on pass every night breaks down across two or three locations. A consultant standardises HACCP packs, opening/closing checks, and supplier verification across sites.",
              },
              {
                title: "Major menu changes or new production methods",
                text: "Introducing sous-vide, vacuum packing, curing, homemade sauces, or PPDS grab-and-go items introduces new critical control points and allergen labelling obligations that require updated hazard analysis.",
              },
              {
                title: "Preparing for an EHO inspection or appealing a rating",
                text: "If you have recently taken over a business, had staff turnover, or received a rating below 5, a pre-inspection audit pinpoints the exact structural and paperwork gaps to fix before requesting a revisit.",
              },
            ],
          },
          { kind: "partner" },
        ],
      },
      {
        id: "find",
        title: "How to Find and Vet the Right Consultant",
        icon: "search",
        blocks: [
          {
            kind: "p",
            text: "Because “food safety consultant” is not a protected title on its own, taking time to vet candidates properly makes all the difference between generic templates and advice that holds up in a real kitchen. Look for four concrete signals when speaking with prospective consultants or agencies:",
          },
          {
            kind: "list",
            icon: "check",
            items: [
              {
                title: "Recognised UK accreditations and qualifications",
                text: "Look for Chartered Institute of Environmental Health (CIEH) or Royal Environmental Health Institute of Scotland (REHIS) qualifications, Level 4 Award in Food Safety Management, Highfield qualifications, or prior experience as a qualified Environmental Health Practitioner.",
              },
              {
                title: "Hands-on hospitality experience",
                text: "Factory manufacturing compliance is very different from a fast-paced restaurant pass or multi-channel takeaway. Ask for examples of hospitality venues of a similar size, cuisine, or service model they have supported.",
              },
              {
                title: "Up-to-date local regulatory knowledge",
                text: "Your consultant should understand current FSA Food Hygiene Rating Scheme scoring, allergen rules including Natasha’s Law, and how local authority EHOs interpret structural versus confidence-in-management criteria.",
              },
              {
                title: "Practical implementation skills, not just binders",
                text: "Avoid anyone who simply emails a generic PDF manual without visiting your site or speaking to your head chef. The right partner walks the floor, coaches your staff, and tailors records to how your kitchen actually operates.",
              },
            ],
          },
          {
            kind: "p",
            text: "Before signing a retainer or audit fee, ask for a clear scope: what will be inspected on site, what written action plan you will receive afterwards, whether follow-up support is included before your EHO visit, and whether they hold professional indemnity insurance.",
          },
        ],
      },
      {
        id: "together",
        title: "How Technology + Consulting Work Together",
        icon: "sync",
        blocks: [
          {
            kind: "p",
            text: "Even the best HACCP plan fails if temperature sheets go missing, paper clipboards get splashed during wash-down, or front-of-house menus fall out of sync with kitchen allergen notes. That is why pairing experienced human consulting with reliable digital operations tools has become the gold standard for modern UK hospitality venues.",
          },
          {
            kind: "p",
            text: "With ShopCube, restaurants bring their till POS, online ordering storefront, kitchen ticketing, and back-office admin portal together in one connected system — alongside Food & Safety, our digital compliance companion. Instead of managing disconnected spreadsheets and greasy paper logs, your team records fridge, freezer, delivery, and cooking temperatures, opening and closing checks, and cleaning schedules straight from a phone or tablet, ready to export as clean reports whenever an inspector asks.",
          },
          {
            kind: "p",
            text: "Meanwhile, keeping menus, modifiers, and allergen information unified across your POS and ordering site reduces miscommunication between the kitchen, counter staff, and online customers. When consultants help establish clear standards and ShopCube handles the daily recording, order flow, and admin reporting, operators spend less time chasing paperwork and more time serving guests safely.",
          },
        ],
      },
    ],
    next: {
      title: "Build safer, smoother hospitality operations with ShopCube",
      text: "Are you a food safety or hospitality consultant supporting UK venues? Register to join our partner network. Running a restaurant or takeaway? Explore how ShopCube unifies your POS, online ordering, and digital compliance.",
    },
  },
];

export const postHref = (slug: string) => `/blog/${slug}`;

/** "12 August 2026" */
export const postDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/* ------------------------------------------------------------- navigation */

export type NavLink = { label: string; href: string; text?: string };

export const NAV: {
  label: string;
  href: string;
  /** other paths that count as this item being current */
  match?: string[];
  groups?: { title: string; links: NavLink[] }[];
  /** the highlighted card on the right of the dropdown */
  feature?: { title: string; text: string; href: string };
}[] = [
  {
    label: "Services",
    href: "/services",
    match: ["/products"],
    feature: {
      title: "Setup, training and support",
      text: "What we take care of before you open and after you launch.",
      href: "/services",
    },
    groups: [
      {
        title: "Setup & support",
        links: [
          { label: "All services", href: "/services" },
          ...SERVICES.map((s) => ({
            label: s.title,
            href: `/services#${s.id}`,
          })),
        ],
      },
      {
        title: "Products",
        links: PRODUCTS.map((p) => ({
          label: p.name,
          href: productHref(p.slug),
          text: p.tagline,
        })),
      },
    ],
  },
  {
    label: "Hardware",
    href: "/hardware",
    feature: {
      title: "The full hardware range",
      text: "Every device family that runs ShopCube, in one place.",
      href: "/hardware",
    },
    groups: [
      {
        title: "Devices",
        links: [
          { label: "All hardware", href: "/hardware" },
          ...HARDWARE.map((c) => ({
            label: c.name,
            href: `/hardware#${c.id}`,
            text: c.text,
          })),
        ],
      },
    ],
  },
  { label: "Food & Safety", href: FOOD_SAFETY_URL },
  ...(SHOW_PRICING ? [{ label: "Pricing", href: "/#pricing" }] : []),
  {
    label: "Partners",
    href: "/partners",
    feature: {
      title: "Work alongside ShopCube",
      text: "For consultants, suppliers and resellers who support hospitality businesses.",
      href: "/partners",
    },
    groups: [
      {
        title: "Partner network",
        links: [
          {
            label: "Partner network",
            href: "/partners",
            text: "How consultants and suppliers work with ShopCube.",
          },
          {
            label: "Consultants",
            href: "/partners/consultants",
            text: "Food safety, HACCP, EHO and launch advisors.",
          },
          {
            label: "Vendors & suppliers",
            href: "/partners/vendors",
            text: "Wholesale grocery and food suppliers.",
          },
          {
            label: "Resellers",
            href: RESELLER_TRACK.href,
            text: "Introduce ShopCube to your customers.",
          },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/how-to",
    match: ["/blog", "/story"],
    feature: {
      title: "How it fits together",
      text: "Follow one order from the till to the dashboard.",
      href: STORY_URL,
    },
    groups: [
      {
        title: "Learn",
        links: [
          {
            label: "How-to videos",
            href: "/how-to",
            text: "Short walkthroughs for everyday tasks.",
          },
          {
            label: "Blog & guides",
            href: "/blog",
            text: "Practical guides for operators.",
          },
          {
            label: "How it fits together",
            href: STORY_URL,
            text: "One order, followed from till to dashboard.",
          },
        ],
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];
