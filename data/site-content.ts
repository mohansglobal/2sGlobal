export type IconName =
  | "menu"
  | "close"
  | "arrow_outward"
  | "public"
  | "deployed_code"
  | "terminal"
  | "shopping_bag"
  | "smartphone"
  | "hub"
  | "neurology"
  | "campaign"
  | "groups"
  | "person_add"
  | "tune"
  | "architecture"
  | "arrow_forward"
  | "arrow_back"
  | "auto_awesome"
  | "engineering"
  | "layers"
  | "handshake"
  | "verified_user"
  | "support_agent"
  | "language"
  | "location_on"
  | "pin_drop"
  | "mail"
  | "add"
  | "remove"
  | "open_in_full" 
  | "flag"
  | "visibility"
  | "check_circle";

export interface NavLinkItem {
  label: string;
  href: string;
  strong?: boolean;
}

export interface PillarItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  icon: IconName;
  title: string;
  description: string;
}




export type TechCategoryId =
  | "frontend"
  | "backend"
  | "mobile"
  | "databases"
  | "cloud"
  | "ai";

export type TechBadgeKind = "react" | "nextjs" | "typescript" | "tailwind" | "code";

export interface TechItem {
  name: string;
  subtitle: string;
  badgeKind: TechBadgeKind;
  codeLabel?: string;
  codeColorClass?: string;
}

export interface TechCategory {
  id: TechCategoryId;
  label: string;
  items: TechItem[];
}

export interface FeaturedProduct {
  title: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface PortfolioProduct {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  balanceDescription?: boolean;
}

export interface WhyChooseUsItem {
  icon: IconName;
  title: string;
  description: string;
  balanceDescription?: boolean;
}


export interface CaseStudyItem {
  category: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  tags: string[];
}

export interface TeamPracticeItem {
  title: string;
  tag: string;
  description: string;
}

export type CountryCode = "IN" | "US" | "GB" | "AE" | "HK" | "BD";

export interface GlobalHubItem {
  code: CountryCode;
  name: string;
}
    
export type ContactHubId = "usa" | "uk" | "india" | "uae" | "hk" | "bangladesh";

export interface ContactHubItem {
  id: ContactHubId;
  code: CountryCode;
  name: string;
  pinCode: string;
  cardLabel: string;
  address: string;
  pinLeft: string;
  pinTop: string;
}

export type GalleryTileLayout = "feature" | "wide" | "square";

export interface GalleryItem {
  id: string;
  title: string;
  tag: string;
  imageSrc: string;
  imageAlt: string;
  layout: GalleryTileLayout;
}

export type TeamDepartment = "leadership" | "engineering" | "operations";

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  department: TeamDepartment;
  imageSrc: string;
  imageAlt: string;
}

export type ProductCategoryId =
  | "enterprise"
  | "healthcare"
  | "commerce"
  | "media-edtech";

export interface CatalogProductItem {
  id: string;
  title: string;
  categoryLabel: string;
  category: ProductCategoryId;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export type CaseStudyDomainId = "enterprise" | "commerce" | "health-ed";

export interface DetailedCaseStudyItem {
  id: string;
  title: string;
  categoryLabel: string;
  domain: CaseStudyDomainId;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  tags: string[];
  imageSrc: string;
  imageAlt: string;
}

export type ServiceCategoryId = "platforms" | "ai-growth" | "augmentation";

export interface DetailedServiceItem {
  id: string;
  title: string;
  category: ServiceCategoryId;
  categoryLabel: string;
  icon: IconName;
  description: string;
}

export const HERO_MEDIA = {
  backgroundSrc: "/images/hero-bg.jpg",
  backgroundAlt: "2S Global Technologies connected enterprise infrastructure",
  bentoPreviewSrc: "/images/hero-bento.jpg",
  bentoPreviewAlt: "Enterprise software preview",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/#home", strong: true },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Our Team", href: "/team" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const ABOUT_PILLARS: PillarItem[] = [
  {
    title: "Global Presence",
    description:
      "Cross-timezone engineering and consulting across India, USA, UK, UAE, Hong Kong, and Bangladesh.",
  },
  {
    title: "Engineering Excellence",
    description:
      "Full-lifecycle delivery spanning architecture, clean codebases, automated QA, and cloud operations.",
  },
  {
    title: "Client-Centric Approach",
    description:
      "Every system is tailored to real operational workflows, measurable business goals, and long-term maintainability.",
  },
  {
    title: "End-to-End Ownership",
    description:
      "From technology consulting and staff augmentation to flagship ERP and AI product delivery.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    icon: "terminal",
    title: "Custom Software Development",
    description:
      "Bespoke web platforms, APIs, and distributed backend systems engineered for reliability.",
  },
  {
    icon: "shopping_bag",
    title: "E-commerce Solutions",
    description:
      "High-conversion multi-vendor storefronts, inventory sync, and secure payment integrations.",
  },
  {
    icon: "smartphone",
    title: "Mobile App Development",
    description:
      "Native iOS, Android, and cross-platform mobile experiences built for speed and usability.",
  },
  {
    icon: "hub",
    title: "ERP Application Development",
    description:
      "Unified enterprise resource planning systems connecting finance, procurement, and operations.",
  },
  {
    icon: "neurology",
    title: "AI & Machine Learning",
    description:
      "Applied intelligence, predictive analytics, and automated workflows integrated into core products.",
  },
  {
    icon: "campaign",
    title: "Digital Marketing & SEO",
    description:
      "Technical search optimization, performance campaigns, and measurable organic growth strategies.",
  },
  {
    icon: "groups",
    title: "IT Staff Augmentation",
    description:
      "Dedicated senior engineers, architects, and QA specialists embedded directly into your teams.",
  },
  {
    icon: "architecture",
    title: "Tailor-Made Enterprise Solutions",
    description:
      "Technology consulting and custom-built infrastructure aligned with complex compliance needs.",
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React", subtitle: "Component UI", badgeKind: "react" },
      { name: "Next.js", subtitle: "App Router SSR", badgeKind: "nextjs" },
      { name: "TypeScript", subtitle: "Type-Safe Systems", badgeKind: "typescript" },
      { name: "Tailwind CSS", subtitle: "Design Tokens", badgeKind: "tailwind" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      {
        name: "Node.js",
        subtitle: "Event-Driven APIs",
        badgeKind: "code",
        codeLabel: "JS",
        codeColorClass: "text-semantic-success",
      },
      {
        name: "Python",
        subtitle: "FastAPI & Django",
        badgeKind: "code",
        codeLabel: "PY",
        codeColorClass: "text-accent-cyan",
      },
      {
        name: ".NET Core",
        subtitle: "Enterprise ERP",
        badgeKind: "code",
        codeLabel: ".NET",
        codeColorClass: "text-accent-violet",
      },
      {
        name: "Java Spring",
        subtitle: "Microservices",
        badgeKind: "code",
        codeLabel: "JVM",
        codeColorClass: "text-ink",
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    items: [
      {
        name: "React Native",
        subtitle: "Cross-Platform",
        badgeKind: "code",
        codeLabel: "RN",
        codeColorClass: "text-accent-cyan",
      },
      {
        name: "Flutter",
        subtitle: "Multi-Device UI",
        badgeKind: "code",
        codeLabel: "FL",
        codeColorClass: "text-accent-cyan",
      },
      {
        name: "Swift",
        subtitle: "Native Apple",
        badgeKind: "code",
        codeLabel: "iOS",
        codeColorClass: "text-ink",
      },
      {
        name: "Kotlin",
        subtitle: "Native Android",
        badgeKind: "code",
        codeLabel: "KT",
        codeColorClass: "text-semantic-success",
      },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    items: [
      {
        name: "PostgreSQL",
        subtitle: "Relational Core",
        badgeKind: "code",
        codeLabel: "PG",
        codeColorClass: "text-accent-cyan",
      },
      {
        name: "MongoDB",
        subtitle: "Document Store",
        badgeKind: "code",
        codeLabel: "MG",
        codeColorClass: "text-semantic-success",
      },
      {
        name: "Redis",
        subtitle: "In-Memory Cache",
        badgeKind: "code",
        codeLabel: "RD",
        codeColorClass: "text-semantic-error",
      },
      {
        name: "MySQL",
        subtitle: "Transactional Data",
        badgeKind: "code",
        codeLabel: "SQL",
        codeColorClass: "text-ink",
      },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    items: [
      {
        name: "AWS",
        subtitle: "Cloud Infrastructure",
        badgeKind: "code",
        codeLabel: "AWS",
        codeColorClass: "text-ink",
      },
      {
        name: "Docker",
        subtitle: "Containerization",
        badgeKind: "code",
        codeLabel: "DK",
        codeColorClass: "text-accent-cyan",
      },
      {
        name: "Kubernetes",
        subtitle: "Orchestration",
        badgeKind: "code",
        codeLabel: "K8s",
        codeColorClass: "text-primary-glow",
      },
      {
        name: "GitHub Actions",
        subtitle: "CI/CD Pipelines",
        badgeKind: "code",
        codeLabel: "CI",
        codeColorClass: "text-ink",
      },
    ],
  },
  {
    id: "ai",
    label: "AI & Machine Learning",
    items: [
      {
        name: "PyTorch",
        subtitle: "Deep Learning",
        badgeKind: "code",
        codeLabel: "PT",
        codeColorClass: "text-ink",
      },
      {
        name: "TensorFlow",
        subtitle: "Model Training",
        badgeKind: "code",
        codeLabel: "TF",
        codeColorClass: "text-accent-cyan",
      },
      {
        name: "OpenAI & Agents",
        subtitle: "Enterprise Copilots",
        badgeKind: "code",
        codeLabel: "LLM",
        codeColorClass: "text-semantic-success",
      },
      {
        name: "LangChain",
        subtitle: "RAG & Workflows",
        badgeKind: "code",
        codeLabel: "LC",
        codeColorClass: "text-accent-violet",
      },
    ],
  },
];

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    title: "Easy Scheduler",
    category: "Workforce & Booking",
    description:
      "Automated resource allocation, appointment routing, and calendar orchestration for distributed teams.",
    imageSrc: "/images/easy-scheduler.png",
    imageAlt: "Easy Scheduler UI dashboard preview",
  },
  {
    title: "Arogyo",
    category: "Digital Healthcare",
    description:
      "Connected healthcare management platform uniting patient records, diagnostics, and clinical scheduling.",
    imageSrc: "/images/product-arogyo.jpg",
    imageAlt: "Arogyo healthcare platform preview",
  },
  {
    title: "Ezy Baskets",
    category: "E-Commerce & Retail",
    description:
      "Omnichannel grocery and retail commerce engine with real-time inventory and last-mile dispatch.",
    imageSrc: "/images/product-ezy-baskets.jpg",
    imageAlt: "Ezy Baskets commerce platform preview",
  },
  {
    title: "Indent Management Application",
    category: "Enterprise Supply Chain",
    description:
      "End-to-end procurement requisition, multi-tier approval workflows, and vendor fulfillment tracking.",
    imageSrc: "/images/product-indent.jpg",
    imageAlt: "Indent Management Application preview",
  },
];

export const PORTFOLIO_PRODUCTS: PortfolioProduct[] = [
  {
    title: "Live Long",
    description: "Preventive wellness and personal health tracking suite.",
    imageSrc: "/images/portfolio-live-long.jpg",
    imageAlt: "Live Long platform preview",
    balanceDescription: true,
  },
  {
    title: "TaboTel",
    description: "Hospitality & property operations management platform.",
    imageSrc: "/images/portfolio-tabotel.jpg",
    imageAlt: "TaboTel hospitality platform preview",
  },
  {
    title: "The Copy",
    description: "Digital publishing and editorial workflow automation.",
    imageSrc: "/images/portfolio-the-copy.jpg",
    imageAlt: "The Copy publishing platform preview",
  },
  {
    title: "A2Z Cart",
    description: "Scalable multi-category marketplace & checkout engine.",
    imageSrc: "/images/portfolio-a2z-cart.jpg",
    imageAlt: "A2Z Cart marketplace preview",
  },
  {
    title: "Quikchek",
    description: "Rapid verification, inspection, and compliance auditing.",
    imageSrc: "/images/portfolio-quikchek.jpg",
    imageAlt: "Quikchek compliance platform preview",
  },
  {
    title: "Probashi",
    description: "Cross-border diaspora services and community portal.",
    imageSrc: "/images/portfolio-probashi.jpg",
    imageAlt: "Probashi portal preview",
  },
  {
    title: "E2 Score",
    description: "Real-time performance scoring and assessment analytics.",
    imageSrc: "/images/portfolio-e2-score.jpg",
    imageAlt: "E2 Score analytics preview",
  },
  {
    title: "Ezy Complex",
    description: "Residential & commercial facility management suite.",
    imageSrc: "/images/portfolio-ezy-complex.jpg",
    imageAlt: "Ezy Complex facility management preview",
  },
  {
    title: "Prashno Uttor",
    description: "Structured knowledge-sharing and Q&A learning platform.",
    imageSrc: "/images/portfolio-prashno-uttor.jpg",
    imageAlt: "Prashno Uttor learning platform preview",
  },
  {
    title: "Indo Bangla Books",
    description: "Cross-border digital bookstore and catalog distribution.",
    imageSrc: "/images/portfolio-indo-bangla.jpg",
    imageAlt: "Indo Bangla Books bookstore preview",
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    icon: "auto_awesome",
    title: "Continuous Innovation",
    description:
      "Modern AI, cloud-native, and automation practices integrated pragmatically into every roadmap.",
  },
  {
    icon: "engineering",
    title: "Experienced Engineering Team",
    description:
      "Senior full-stack, mobile, and DevOps specialists who own architecture from day one.",
    balanceDescription: true,
  },
  {
    icon: "layers",
    title: "Scalable Architecture",
    description:
      "Modular systems designed to handle growing user volume, multi-region compliance, and uptime.",
  },
  {
    icon: "handshake",
    title: "Flexible Engagement Models",
    description:
      "Dedicated product squads, fixed-scope delivery, or embedded staff augmentation.",
  },
  {
    icon: "verified_user",
    title: "Client-Centric Development",
    description:
      "Transparent sprint cadences, direct engineering communication, and clear milestones.",
  },
  {
    icon: "support_agent",
    title: "Long-Term Technical Support",
    description:
      "Proactive monitoring, security patching, and iterative feature evolution post-launch.",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    category: "Healthcare & Scheduling",
    title: "Unified Clinical & Workforce Orchestration",
    challenge:
      "Fragmented appointment calendars and manual practitioner rostering across multiple clinics.",
    solution:
      "Engineered a real-time scheduling and patient record engine with automated conflict resolution.",
    outcome:
      "Streamlined multi-location coordination and unified digital patient intake.",
    tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    category: "Enterprise ERP & Supply Chain",
    title: "Automated Indent & Procurement Workflow",
    challenge:
      "Paper-based requisition approvals causing inventory bottlenecks across regional warehouses.",
    solution:
      "Built a role-based Indent Management Application with audit trails and ERP ledger sync.",
    outcome:
      "Real-time visibility from requisition through vendor dispatch and invoice reconciliation.",
    tags: [".NET Core", "TypeScript", "AWS"],
  },
  {
    category: "E-Commerce & Mobile",
    title: "Omnichannel Retail & Delivery Platform",
    challenge:
      "Disconnected web storefronts and mobile ordering flows struggling with live stock accuracy.",
    solution:
      "Delivered a unified commerce core powering web and native mobile apps with live order tracking.",
    outcome:
      "Consistent checkout reliability and synchronized catalog management across channels.",
    tags: ["Next.js", "Flutter", "Redis"],
  },
];

export const TEAM_PRACTICES: TeamPracticeItem[] = [
  {
    title: "Executive Leadership",
    tag: "Strategy",
    description:
      "Guiding global client partnerships, enterprise governance, and long-term technology roadmaps.",
  },
  {
    title: "Solutions Architecture",
    tag: "Systems",
    description:
      "Designing resilient cloud, ERP, and multi-tenant software foundations.",
  },
  {
    title: "AI & Automation Lab",
    tag: "Applied ML",
    description:
      "Building production machine learning pipelines and intelligent workflow agents.",
  },
  {
    title: "Full-Stack & QA Squads",
    tag: "Delivery",
    description:
      "Cross-functional web, mobile, and automated testing engineers across six regions.",
  },
];

export const GLOBAL_HUBS: GlobalHubItem[] = [
  { code: "IN", name: "India" },
  { code: "US", name: "USA" },
  { code: "GB", name: "United Kingdom" },
  { code: "AE", name: "UAE" },
  { code: "HK", name: "Hong Kong" },
  { code: "BD", name: "Bangladesh" },
];


export const CONTACT_MAP_MEDIA = {
  src: "/images/contact-map.jpg",
  alt: "Google Maps view of 2S Global Technologies global offices",
} as const;

export const CONTACT_DETAILS = {
  location: "871 US Highway 202N #79 Hillsborough, NJ 08876",
  email: "hello@2sglobal.co",
} as const;

export const CONTACT_HUBS: ContactHubItem[] = [
  {
    id: "usa",
    code: "US",
    name: "USA",
    pinCode: "USA",
    cardLabel: "USA Headquarters",
    address: "871 US Highway 202N #79 Hillsborough, NJ 08876",
    pinLeft: "24%",
    pinTop: "38%",
  },
  {
    id: "uk",
    code: "GB",
    name: "UK",
    pinCode: "UK",
    cardLabel: "United Kingdom Hub",
    address: "37, Green Street, London, E7 8DA, United Kingdom",
    pinLeft: "47%",
    pinTop: "28%",
  },
  {
    id: "india",
    code: "IN",
    name: "India",
    pinCode: "IN",
    cardLabel: "India Engineering Hub",
    address:
      "308, Webel IT Park (Phase II), DH Block, Action Area 1D, New Town, Kolkata- 700160",
    pinLeft: "69%",
    pinTop: "52%",
  },
  {
    id: "uae",
    code: "AE",
    name: "UAE",
    pinCode: "UAE",
    cardLabel: "UAE Regional Office",
    address: "Business Centre, Sharjah Publishing City Free Zone, Sharjah, UAE",
    pinLeft: "59%",
    pinTop: "48%",
  },
  {
    id: "hk",
    code: "HK",
    name: "Hong Kong",
    pinCode: "HK",
    cardLabel: "Hong Kong Office",
    address:
      "RM 1904, 19/F Kwong Fat Comm Building, 582 Canton Road Yau Ma Tei KLN, Hong Kong",
    pinLeft: "81%",
    pinTop: "50%",
  },
  {
    id: "bangladesh",
    code: "BD",
    name: "Bangladesh",
    pinCode: "BD",
    cardLabel: "Bangladesh Office",
    address: "111, Naya Paltan, 4th Floor, Paltan, Dhaka 1000",
    pinLeft: "74%",
    pinTop: "48%",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "annual-tech-townhall",
    title: "Annual Tech Townhall",
    tag: "Office Event",
    imageSrc: "/images/gallery-studio.jpg",
    imageAlt: "2S Global engineering team celebrating together at the annual office townhall",
    layout: "feature",
  },
  {
    id: "leadership-summit",
    title: "Leadership Summit",
    tag: "Conference",
    imageSrc: "/images/gallery-architecture.jpg",
    imageAlt: "Global technology summit and conference hall gathering",
    layout: "square",
  },
  {
    id: "product-launch-party",
    title: "Product Launch Party",
    tag: "Celebration",
    imageSrc: "/images/gallery-sprint.jpg",
    imageAlt: "Product and engineering teammates celebrating a major software launch",
    layout: "square",
  },
  {
    id: "quarterly-planning-meetup",
    title: "Quarterly Planning Meetup",
    tag: "Team Event",
    imageSrc: "/images/gallery-standup.jpg",
    imageAlt: "Colleagues gathered in a glass conference room for an office meetup",
    layout: "wide",
  },
  {
    id: "developer-birthday-surprise",
    title: "Developer Birthday Surprise",
    tag: "Birthdays",
    imageSrc: "/images/gallery-cloud.jpg",
    imageAlt:
      "Engineering workstation decorated with balloons, pastries, and a Happy Birthday card",
    layout: "square",
  },
  {
    id: "milestone-cake-cutting",
    title: "Milestone Cake Cutting",
    tag: "Birthdays",
    imageSrc: "/images/gallery-workshop.jpg",
    imageAlt: "Lit birthday candle on a celebration cake for an office birthday",
    layout: "wide",
  },
  {
    id: "friday-coffee-social",
    title: "Friday Coffee Social",
    tag: "Culture",
    imageSrc: "/images/gallery-ai-pod.jpg",
    imageAlt: "Teammates laughing over coffee and pastries during a Friday office social",
    layout: "square",
  },
];

export const TEAM_FILTERS: { id: "all" | TeamDepartment; label: string }[] = [
  { id: "all", label: "All (9)" },
  { id: "leadership", label: "Leadership" },
  { id: "engineering", label: "Engineering" },
  { id: "operations", label: "Operations" },
];

export const TEAM_PERSONNEL: TeamMemberItem[] = [
  {
    id: "dr-sunit-k-p",
    name: "Dr Sunit K P",
    role: "Managing Director",
    department: "leadership",
    imageSrc: "/images/team-sunit.jpg",
    imageAlt: "Dr Sunit K P, Managing Director",
  },
  {
    id: "dipanwita",
    name: "Dipanwita",
    role: "Management",
    department: "leadership",
    imageSrc: "/images/team-dipanwita.jpg",
    imageAlt: "Dipanwita, Management",
  },
  {
    id: "avik",
    name: "Avik",
    role: "Project Lead",
    department: "leadership",
    imageSrc: "/images/team-avik.jpg",
    imageAlt: "Avik, Project Lead",
  },
  {
    id: "abhishek",
    name: "Abhishek",
    role: "Full Stack Developer",
    department: "engineering",
    imageSrc: "/images/team-abhishek.jpg",
    imageAlt: "Abhishek, Full Stack Developer",
  },
  {
    id: "soumya",
    name: "Soumya",
    role: "Senior Software Developer",
    department: "engineering",
    imageSrc: "/images/team-soumya.jpg",
    imageAlt: "Soumya, Senior Software Developer",
  },
  {
    id: "mohan",
    name: "Mohan",
    role: "Software Engineer",
    department: "engineering",
    imageSrc: "/images/team-mohan.jpg",
    imageAlt: "Mohan, Software Engineer",
  },
  {
    id: "souvik",
    name: "Souvik",
    role: "Software Developer",
    department: "engineering",
    imageSrc: "/images/team-souvik.jpg",
    imageAlt: "Souvik, Software Developer",
  },
  {
    id: "abhisek",
    name: "Abhisek",
    role: "Software Developer",
    department: "engineering",
    imageSrc: "/images/team-abhisek.jpg",
    imageAlt: "Abhisek, Software Developer",
  },
  {
    id: "mrinmoy",
    name: "Mrinmoy",
    role: "Data Entry Operator",
    department: "operations",
    imageSrc: "/images/team-mrinmoy.jpg",
    imageAlt: "Mrinmoy, Data Entry Operator",
  },
];

export const PRODUCT_FILTERS: { id: "all" | ProductCategoryId; label: string }[] = [
  { id: "all", label: "All (14)" },
  { id: "enterprise", label: "Enterprise" },
  { id: "healthcare", label: "Healthcare" },
  { id: "commerce", label: "Commerce" },
  { id: "media-edtech", label: "Media & EdTech" },
];

export const CATALOG_PRODUCTS: CatalogProductItem[] = [
  {
    id: "easy-scheduler",
    title: "Easy Scheduler",
    categoryLabel: "Workforce & Booking",
    category: "enterprise",
    description:
      "Automated resource allocation, appointment routing, and calendar orchestration.",
    imageSrc: "/images/easy-scheduler.png",
    imageAlt: "Easy Scheduler UI dashboard preview",
  },
  {
    id: "arogyo",
    title: "Arogyo",
    categoryLabel: "Digital Healthcare",
    category: "healthcare",
    description:
      "Connected healthcare platform uniting patient records, diagnostics, and clinical scheduling.",
    imageSrc: "/images/product-arogyo.jpg",
    imageAlt: "Arogyo healthcare platform preview",
  },
  {
    id: "live-long",
    title: "Live Long",
    categoryLabel: "Wellness & Health",
    category: "healthcare",
    description:
      "Preventive wellness and personal health tracking suite for everyday care.",
    imageSrc: "/images/portfolio-live-long.jpg",
    imageAlt: "Live Long wellness suite preview",
  },
  {
    id: "ezy-baskets",
    title: "Ezy Baskets",
    categoryLabel: "E-Commerce & Retail",
    category: "commerce",
    description:
      "Omnichannel grocery and retail commerce engine with live inventory and dispatch.",
    imageSrc: "/images/product-ezy-baskets.jpg",
    imageAlt: "Ezy Baskets commerce engine preview",
  },
  {
    id: "tabotel",
    title: "TaboTel",
    categoryLabel: "Hospitality Operations",
    category: "enterprise",
    description:
      "Hospitality and property operations management platform for multi-site teams.",
    imageSrc: "/images/portfolio-tabotel.jpg",
    imageAlt: "TaboTel hospitality platform preview",
  },
  {
    id: "the-copy",
    title: "The Copy",
    categoryLabel: "Digital Publishing",
    category: "media-edtech",
    description:
      "Digital publishing and editorial workflow automation for modern newsrooms.",
    imageSrc: "/images/portfolio-the-copy.jpg",
    imageAlt: "The Copy publishing platform preview",
  },
  {
    id: "a2z-cart",
    title: "A2Z Cart",
    categoryLabel: "Multi-Vendor Commerce",
    category: "commerce",
    description: "Scalable multi-category marketplace and unified checkout engine.",
    imageSrc: "/images/portfolio-a2z-cart.jpg",
    imageAlt: "A2Z Cart marketplace preview",
  },
  {
    id: "quikchek",
    title: "Quikchek",
    categoryLabel: "Audit & Compliance",
    category: "enterprise",
    description: "Rapid verification, field inspection, and compliance auditing platform.",
    imageSrc: "/images/portfolio-quikchek.jpg",
    imageAlt: "Quikchek compliance platform preview",
  },
  {
    id: "probashi",
    title: "Probashi",
    categoryLabel: "Community Portal",
    category: "media-edtech",
    description:
      "Cross-border diaspora services, directory, and community engagement portal.",
    imageSrc: "/images/portfolio-probashi.jpg",
    imageAlt: "Probashi community portal preview",
  },
  {
    id: "e2-score",
    title: "E2 Score",
    categoryLabel: "Analytics & Scoring",
    category: "enterprise",
    description:
      "Real-time performance scoring, benchmarking, and assessment analytics.",
    imageSrc: "/images/portfolio-e2-score.jpg",
    imageAlt: "E2 Score analytics platform preview",
  },
  {
    id: "ezy-complex",
    title: "Ezy Complex",
    categoryLabel: "Facility Management",
    category: "enterprise",
    description:
      "Residential and commercial facility management, billing, and resident portal.",
    imageSrc: "/images/portfolio-ezy-complex.jpg",
    imageAlt: "Ezy Complex facility management preview",
  },
  {
    id: "indent-management-system",
    title: "Indent Management System",
    categoryLabel: "Enterprise Supply Chain",
    category: "enterprise",
    description:
      "End-to-end procurement requisition, multi-tier approval workflows, and vendor fulfillment tracking.",
    imageSrc: "/images/product-indent.jpg",
    imageAlt: "Indent Management System dashboard preview",
  },
  {
    id: "prashno-uttor",
    title: "Prashno Uttor",
    categoryLabel: "EdTech & Learning",
    category: "media-edtech",
    description:
      "Structured knowledge-sharing, assessment, and Q&A learning platform.",
    imageSrc: "/images/portfolio-prashno-uttor.jpg",
    imageAlt: "Prashno Uttor learning platform preview",
  },
  {
    id: "indo-bangla-books",
    title: "Indo Bangla Books",
    categoryLabel: "Digital Bookstore",
    category: "commerce",
    description:
      "Cross-border digital bookstore, catalog distribution, and order fulfillment.",
    imageSrc: "/images/portfolio-indo-bangla.jpg",
    imageAlt: "Indo Bangla Books bookstore preview",
  },
];

export const CASE_STUDY_FILTERS: { id: "all" | CaseStudyDomainId; label: string }[] = [
  { id: "all", label: "All (8)" },
  { id: "enterprise", label: "Enterprise" },
  { id: "commerce", label: "Commerce" },
  { id: "health-ed", label: "Health & EdTech" },
];

export const DETAILED_CASE_STUDIES: DetailedCaseStudyItem[] = [
  {
    id: "indent-management-application",
    title: "Indent Management Application",
    categoryLabel: "Enterprise Supply Chain",
    domain: "enterprise",
    summary:
      "Automated multi-warehouse requisition approvals and ERP ledger synchronization.",
    challenge:
      "Paper-based requisition approvals caused inventory bottlenecks across regional warehouses.",
    solution:
      "Built a role-based Indent Management Application with multi-tier audit trails and real-time ERP ledger sync.",
    outcome:
      "Real-time procurement visibility from requisition through vendor dispatch and invoice reconciliation.",
    tags: [".NET Core", "TypeScript", "AWS"],
    imageSrc: "/images/product-indent.jpg",
    imageAlt: "Indent Management Application case study preview",
  },
  {
    id: "easy-scheduler-orchestration",
    title: "Easy Scheduler",
    categoryLabel: "Workforce & Booking",
    domain: "enterprise",
    summary: "Unified multi-location rostering with real-time conflict resolution.",
    challenge:
      "Distributed service teams struggled with overlapping bookings and manual shift allocation.",
    solution:
      "Engineered a drag-and-drop scheduling core with automated availability rules and instant notifications.",
    outcome:
      "Eliminated double-bookings and streamlined resource utilization across regional offices.",
    tags: ["React", "Node.js", "PostgreSQL"],
    imageSrc: "/images/easy-scheduler.png",
    imageAlt: "Easy Scheduler workforce orchestration preview",
  },
  {
    id: "arogyo-clinical-platform",
    title: "Arogyo Clinical Platform",
    categoryLabel: "Digital Healthcare",
    domain: "health-ed",
    summary:
      "Connected patient intake, diagnostics, and practitioner scheduling across clinics.",
    challenge:
      "Fragmented appointment calendars and disconnected diagnostic records slowed down patient care.",
    solution:
      "Delivered a unified healthcare portal combining digital patient records, lab workflows, and clinical scheduling.",
    outcome:
      "Streamlined multi-clinic coordination and unified digital patient intake.",
    tags: ["React", "Node.js", "PostgreSQL"],
    imageSrc: "/images/product-arogyo.jpg",
    imageAlt: "Arogyo clinical healthcare platform preview",
  },
  {
    id: "ezy-baskets-omnichannel",
    title: "Ezy Baskets Omnichannel",
    categoryLabel: "E-Commerce & Mobile",
    domain: "commerce",
    summary: "Synchronized storefront, mobile ordering, and live last-mile dispatch.",
    challenge:
      "Disconnected web storefronts and mobile ordering flows struggled with live stock accuracy.",
    solution:
      "Built a unified commerce core powering web and mobile apps with live inventory and dispatch tracking.",
    outcome:
      "Consistent checkout reliability and synchronized catalog management across every sales channel.",
    tags: ["Next.js", "Flutter", "Redis"],
    imageSrc: "/images/product-ezy-baskets.jpg",
    imageAlt: "Ezy Baskets omnichannel retail preview",
  },
  {
    id: "a2z-cart-marketplace",
    title: "A2Z Cart Marketplace",
    categoryLabel: "Multi-Vendor Commerce",
    domain: "commerce",
    summary: "High-concurrency multi-vendor catalog and unified payment checkout.",
    challenge:
      "Independent merchants needed a shared marketplace supporting split settlements and real-time order routing.",
    solution:
      "Architected a scalable multi-vendor commerce engine with automated payouts and vendor fulfillment dashboards.",
    outcome:
      "Enabled rapid merchant onboarding and reliable peak-traffic checkout performance.",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    imageSrc: "/images/portfolio-a2z-cart.jpg",
    imageAlt: "A2Z Cart multi-vendor marketplace preview",
  },
  {
    id: "tabotel-hospitality-suite",
    title: "TaboTel Hospitality Suite",
    categoryLabel: "Hospitality Operations",
    domain: "enterprise",
    summary: "Centralized property inventory, housekeeping dispatch, and guest billing.",
    challenge:
      "Multi-property operators lacked unified visibility across front-desk bookings and room readiness.",
    solution:
      "Developed a cloud property operations suite linking reservations, housekeeping tasks, and automated invoicing.",
    outcome:
      "Faster room turnaround and centralized reporting across distributed hospitality sites.",
    tags: ["React", "Python", "AWS"],
    imageSrc: "/images/portfolio-tabotel.jpg",
    imageAlt: "TaboTel hospitality operations preview",
  },
  {
    id: "quikchek-compliance-engine",
    title: "Quikchek Compliance Engine",
    categoryLabel: "Audit & Compliance",
    domain: "enterprise",
    summary: "Mobile-first field inspections with automated SLA verification trails.",
    challenge:
      "Manual paper checklists delayed compliance reporting and obscured recurring site issues.",
    solution:
      "Created an offline-capable inspection platform with photo evidence, rule scoring, and instant PDF audits.",
    outcome:
      "Standardized field audits and real-time compliance visibility for operations leadership.",
    tags: ["React Native", "Node.js", "MongoDB"],
    imageSrc: "/images/portfolio-quikchek.jpg",
    imageAlt: "Quikchek field compliance engine preview",
  },
  {
    id: "prashno-uttor-edtech",
    title: "Prashno Uttor EdTech",
    categoryLabel: "EdTech & Learning",
    domain: "health-ed",
    summary: "Interactive Q&A learning workflows and real-time assessment scoring.",
    challenge:
      "Students and educators needed structured peer Q&A paired with fast formative assessment feedback.",
    solution:
      "Engineered a responsive knowledge-sharing and adaptive quiz platform with instant analytics.",
    outcome:
      "Higher learner engagement and clear topic-level mastery insights for instructors.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    imageSrc: "/images/portfolio-prashno-uttor.jpg",
    imageAlt: "Prashno Uttor EdTech platform preview",
  },
];

export const SERVICE_FILTERS: { id: "all" | ServiceCategoryId; label: string }[] = [
  { id: "all", label: "All (9)" },
  { id: "platforms", label: "Platforms" },
  { id: "ai-growth", label: "AI & Growth" },
  { id: "augmentation", label: "Staffing" },
];

export const DETAILED_SERVICES: DetailedServiceItem[] = [
  {
    id: "ecommerce-application",
    title: "E-Commerce Application",
    category: "platforms",
    categoryLabel: "Platforms",
    icon: "shopping_bag",
    description:
      "Tailored online storefronts engineered for conversion, inventory sync, and seamless checkout.",
  },
  {
    id: "mobile-apps-development",
    title: "Mobile Apps Development",
    category: "platforms",
    categoryLabel: "Platforms",
    icon: "smartphone",
    description:
      "Intuitive, high-performance native and cross-platform apps built for iOS and Android.",
  },
  {
    id: "erp-application",
    title: "ERP Application",
    category: "platforms",
    categoryLabel: "Platforms",
    icon: "hub",
    description:
      "Scalable, secure enterprise resource planning systems unifying finance, supply chain, and operations.",
  },
  {
    id: "tailor-made-solutions",
    title: "Tailor-Made Solutions",
    category: "platforms",
    categoryLabel: "Platforms",
    icon: "architecture",
    description:
      "Custom-built software applications designed around your exact operational workflows and compliance needs.",
  },
  {
    id: "ai-machine-learning",
    title: "AI & Machine Learning",
    category: "ai-growth",
    categoryLabel: "AI & Growth",
    icon: "neurology",
    description:
      "Applied intelligence, predictive analytics, and automated workflows integrated into core products.",
  },
  {
    id: "digital-marketing-seo",
    title: "Digital Marketing & SEO",
    category: "ai-growth",
    categoryLabel: "AI & Growth",
    icon: "campaign",
    description:
      "Technical SEO, PPC, and performance campaigns engineered to grow qualified visibility and leads.",
  },
  {
    id: "on-demand-hiring",
    title: "On-Demand Hiring Resources",
    category: "augmentation",
    categoryLabel: "Staffing",
    icon: "person_add",
    description:
      "Vetted developers, designers, and QA engineers ready to accelerate your delivery roadmap.",
  },
  {
    id: "flexible-engagement-models",
    title: "Flexible Engagement Models",
    category: "augmentation",
    categoryLabel: "Staffing",
    icon: "tune",
    description:
      "Adaptable retainers spanning short-term sprints to dedicated long-term product squads.",
  },
  {
    id: "seamless-team-integration",
    title: "Seamless Team Integration",
    category: "augmentation",
    categoryLabel: "Staffing",
    icon: "groups",
    description:
      "Embedded specialists aligned directly with your engineering tools, sprint cadence, and goals.",
  },
];

export interface AboutStatItem {
  value: string;
  label: string;
}

export interface MissionVisionItem {
  title: string;
  icon: IconName;
  points: string[];
}

export interface SdlcPhaseItem {
  step: string;
  title: string;
}

export const ABOUT_FOOTPRINT_MEDIA = {
  src: "/images/contact-map.jpg",
  alt: "2S Global Technologies presence across 5 continents",
} as const;

export const ABOUT_OVERVIEW_PILLARS: PillarItem[] = [
  {
    title: "Innovation",
    description: "Future-proof architectures and applied AI.",
  },
  {
    title: "Collaboration",
    description: "Client-centric partnerships built on trust.",
  },
  {
    title: "Excellence",
    description: "Quality embedded in every line of code.",
  },
];

export const ABOUT_FOOTPRINT_STATS: AboutStatItem[] = [
  { value: "USA", label: "NJ Headquarters" },
  { value: "12", label: "Countries, 5 Continents" },
  { value: "100+", label: "ERP Applications" },
  { value: "10+ Yrs", label: "Process Automation" },
];

export const MISSION_VISION_CARDS: MissionVisionItem[] = [
  {
    title: "Our Mission",
    icon: "flag",
    points: [
      "Empower businesses globally with innovative, scalable, and reliable digital solutions.",
      "Exceed client expectations through agile methodologies and deep engineering expertise.",
      "Cultivate a collaborative culture that attracts top talent and continuous learning.",
    ],
  },
  {
    title: "Our Vision",
    icon: "visibility",
    points: [
      "Be a globally recognized leader in digital transformation, synonymous with quality.",
      "Shape the future with software platforms that simplify complex enterprise operations.",
      "Build lasting partnerships that contribute directly to our clients' sustained success.",
    ],
  },
];

export const SDLC_PHASES: SdlcPhaseItem[] = [
  { step: "01", title: "Requirement Gathering" },
  { step: "02", title: "Communication" },
  { step: "03", title: "Feasibility Study" },
  { step: "04", title: "System Analysis" },
  { step: "05", title: "Software Design" },
  { step: "06", title: "Coding" },
  { step: "07", title: "Testing" },
  { step: "08", title: "Integration" },
  { step: "09", title: "Implementation" },
  { step: "10", title: "Operation & Maintenance" },
];

export const DELIVERY_STANDARDS: PillarItem[] = [
  {
    title: "Innovation & Cloud",
    description:
      "Proactive adoption of AI, ML, and cloud automation to reduce operational overhead and improve system resilience.",
  },
  {
    title: "Agile Requirements",
    description:
      "Iterative discovery, backlog prioritization, and transparent sprint demos keep stakeholders aligned at every step.",
  },
  {
    title: "24/7 Client Support",
    description:
      "Continuous monitoring, proactive maintenance, and cross-timezone engineering coverage post-launch.",
  },
];
