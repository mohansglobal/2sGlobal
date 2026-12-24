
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
  | "chevron_left"
  | "chevron_right"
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

export interface AiProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: IconName;
  image: string;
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
  id: string;
  title: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface PortfolioProduct {
  id: string;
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
  id: string;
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

export type CountryCode =
  | "US"
  | "GB"
  | "AE"
  | "HK"
  | "NL"
  | "DE"
  | "IT"
  | "DK";

export interface GlobalHubItem {
  code: CountryCode;
  name: string;
}
    
export type ContactHubId =
  | "usa"
  | "uk"
  | "uae"
  | "hk"
  | "netherlands"
  | "germany"
  | "italy"
  | "denmark";

export interface ContactHubItem {
  id: ContactHubId;
  code: CountryCode;
  name: string;
  pinCode: string;
  cardLabel: string;
  address: string;
  hasPhysicalOffice?: boolean;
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

export interface ProductHighlightItem {
  title: string;
  detail: string;
}

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface CatalogProductItem {
  id: string;
  title: string;
  tagline: string;
  categoryLabel: string;
  category: ProductCategoryId;
  description: string;
  overview: string;
  imageSrc: string;
  imageAlt: string;
  highlights: ProductHighlightItem[];
  deploymentSpecs: ProductSpecItem[];
  gallery: ProductGalleryImage[];
  relatedCaseStudyId?: string;
}

export type CaseStudyDomainId = "enterprise" | "commerce" | "health-ed";

export interface CaseStudyDetailPoint {
  title: string;
  detail: string;
}

export interface DetailedCaseStudyItem {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  domain: CaseStudyDomainId;
  summary: string;
  executiveSummary: string;
  challenge: string;
  problemPoints: CaseStudyDetailPoint[];
  solution: string;
  solutionFeatures: CaseStudyDetailPoint[];
  outcome: string;
  impactOutcomes: CaseStudyDetailPoint[];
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
  image?: string;
}

export const HERO_MEDIA = {
  backgroundSrc: "/images/hero-bg.jpg",
  backgroundAlt: "2S Global Technologies connected enterprise infrastructure",
  bentoPreviewSrc: "/images/hero-bento.jpg",
  bentoPreviewAlt: "Enterprise software preview",
} as const;

export const HIRE_US_BANNER_MEDIA = {
  src: "/images/hire-us-banner.jpg",
  alt: "Senior software engineers collaborating on code and system architecture in a modern studio",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/#home", strong: true },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "AI Products", href: "/ai-products" },
  // { label: "Products", href: "/products" },
  // { label: "Case Studies", href: "/case-studies" },
  // { label: "Our Team", href: "/team" },
  // { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const ABOUT_PILLARS: PillarItem[] = [
  {
    title: "Multi-Region Delivery",
    description:
      "Follow-the-sun engineering and consulting led from our UK headquarters across UK, USA, UAE, Hong Kong, Netherlands, Germany, Italy, and Denmark.",
  },
  {
    title: "Production-First Rigor",
    description:
      "Disciplined architecture, clean codebases, automated QA, and resilient cloud operations from day one.",
  },
  {
    title: "Workflow-Driven Design",
    description:
      "Every system is shaped around how your teams actually operate, prioritizing measurable efficiency and adoption.",
  },
  {
    title: "Full-Lifecycle Ownership",
    description:
      "One accountable partner from technical discovery and embedded squads through flagship ERP and AI rollouts.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    icon: "terminal",
    title: "Custom Software Development",
    description:
      "Tailored web applications, resilient APIs, and distributed backend platforms built for high availability.",
  },
  {
    icon: "shopping_bag",
    title: "E-commerce Solutions",
    description:
      "Conversion-focused storefronts, multi-vendor marketplaces, live inventory sync, and reliable checkout flows.",
  },
  {
    icon: "smartphone",
    title: "Mobile App Development",
    description:
      "Fast, intuitive iOS, Android, and cross-platform mobile apps crafted for everyday operational speed.",
  },
  {
    icon: "hub",
    title: "ERP Application Development",
    description:
      "Connected resource planning systems uniting finance, procurement, warehousing, and executive reporting.",
  },
  {
    icon: "neurology",
    title: "AI & Machine Learning",
    description:
      "Practical machine learning models, predictive forecasting, and automated copilots embedded in core tools.",
  },
  {
    icon: "campaign",
    title: "Digital Marketing & SEO",
    description:
      "Technical search architecture, performance acquisition, and data-backed organic growth programs.",
  },
  {
    icon: "groups",
    title: "IT Staff Augmentation",
    description:
      "Vetted senior developers, solution architects, and QA specialists integrated directly into your sprints.",
  },
  {
    icon: "architecture",
    title: "Tailor-Made Enterprise Solutions",
    description:
      "Advisory-led systems architecture and custom platforms aligned with strict enterprise compliance.",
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
    id: "easy-scheduler",
    title: "Easy Scheduler",
    category: "Workforce & Booking",
    description:
      "Automated resource allocation, appointment routing, and calendar orchestration for distributed teams.",
    imageSrc: "/images/easy-scheduler.png",
    imageAlt: "Easy Scheduler UI dashboard preview",
  },
  {
    id: "arogyo",
    title: "Arogyo",
    category: "Digital Healthcare",
    description:
      "Connected healthcare management platform uniting patient records, diagnostics, and clinical scheduling.",
    imageSrc: "/images/product-arogyo.jpg",
    imageAlt: "Arogyo healthcare platform preview",
  },
  {
    id: "ezy-baskets",
    title: "Ezy Baskets",
    category: "E-Commerce & Retail",
    description:
      "Omnichannel grocery and retail commerce engine with real-time inventory and last-mile dispatch.",
    imageSrc: "/images/product-ezy-baskets.jpg",
    imageAlt: "Ezy Baskets commerce platform preview",
  },
  {
    id: "indent-management-system",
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
    id: "live-long",
    title: "Live Long",
    description: "Preventive wellness and personal health tracking suite.",
    imageSrc: "/images/portfolio-live-long.jpg",
    imageAlt: "Live Long platform preview",
    balanceDescription: true,
  },
  {
    id: "tabotel",
    title: "TaboTel",
    description: "Hospitality & property operations management platform.",
    imageSrc: "/images/portfolio-tabotel.jpg",
    imageAlt: "TaboTel hospitality platform preview",
  },
  {
    id: "the-copy",
    title: "The Copy",
    description: "Digital publishing and editorial workflow automation.",
    imageSrc: "/images/portfolio-the-copy.jpg",
    imageAlt: "The Copy publishing platform preview",
  },
  {
    id: "a2z-cart",
    title: "A2Z Cart",
    description: "Scalable multi-category marketplace & checkout engine.",
    imageSrc: "/images/portfolio-a2z-cart.jpg",
    imageAlt: "A2Z Cart marketplace preview",
  },
  {
    id: "quikchek",
    title: "Quikchek",
    description: "Rapid verification, inspection, and compliance auditing.",
    imageSrc: "/images/portfolio-quikchek.jpg",
    imageAlt: "Quikchek compliance platform preview",
  },
  {
    id: "probashi",
    title: "Probashi",
    description: "Cross-border diaspora services and community portal.",
    imageSrc: "/images/portfolio-probashi.jpg",
    imageAlt: "Probashi portal preview",
  },
  {
    id: "e2-score",
    title: "E2 Score",
    description: "Real-time performance scoring and assessment analytics.",
    imageSrc: "/images/portfolio-e2-score.jpg",
    imageAlt: "E2 Score analytics preview",
  },
  {
    id: "ezy-complex",
    title: "Ezy Complex",
    description: "Residential & commercial facility management suite.",
    imageSrc: "/images/portfolio-ezy-complex.jpg",
    imageAlt: "Ezy Complex facility management preview",
  },
  {
    id: "prashno-uttor",
    title: "Prashno Uttor",
    description: "Structured knowledge-sharing and Q&A learning platform.",
    imageSrc: "/images/portfolio-prashno-uttor.jpg",
    imageAlt: "Prashno Uttor learning platform preview",
  },
  {
    id: "indo-bangla-books",
    title: "Indo Bangla Books",
    description: "Cross-border digital bookstore and catalog distribution.",
    imageSrc: "/images/portfolio-indo-bangla.jpg",
    imageAlt: "Indo Bangla Books bookstore preview",
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    icon: "auto_awesome",
    title: "Pragmatic Innovation",
    description:
      "Applied AI, cloud-native tooling, and workflow automation adopted where they deliver clear ROI.",
  },
  {
    icon: "engineering",
    title: "Senior-Led Engineering",
    description:
      "Experienced full-stack, mobile, and DevOps leads owning architecture and quality from day one.",
    balanceDescription: true,
  },
  {
    icon: "layers",
    title: "Modular Foundations",
    description:
      "Composable software designed to scale across growing user bases, regions, and compliance rules.",
  },
  {
    icon: "handshake",
    title: "Adaptable Engagement",
    description:
      "Choose dedicated product squads, milestone-based delivery, or embedded staff augmentation.",
  },
  {
    icon: "verified_user",
    title: "Transparent Execution",
    description:
      "Predictable sprint cadences, direct engineer access, and clear delivery checkpoints.",
  },
  {
    icon: "support_agent",
    title: "Dedicated Post-Launch Care",
    description:
      "Continuous monitoring, proactive security updates, and iterative roadmap support after go-live.",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "arogyo-clinical-platform",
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
    id: "indent-management-application",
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
    id: "ezy-baskets-omnichannel",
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
  { code: "GB", name: "UK" },
  { code: "US", name: "USA" },
  { code: "AE", name: "UAE" },
  { code: "HK", name: "Hong Kong" },
  { code: "NL", name: "Netherlands" },
  { code: "DE", name: "Germany" },
  { code: "IT", name: "Italy" },
  { code: "DK", name: "Denmark" },
];


export const CONTACT_MAP_MEDIA = {
  src: "/images/contact-map.jpg",
  alt: "Google Maps view of 2S Global Technologies global offices",
} as const;

export const CONTACT_DETAILS = {
  location: "London, United Kingdom",
  phone: "+447405271290",
  email: "hello@2sglobal.co",
} as const;

export const CONTACT_HUBS: ContactHubItem[] = [
  {
    id: "uk",
    code: "GB",
    name: "UK",
    pinCode: "United Kingdom",
    cardLabel: "UK Headquarters",
    address: "London, United Kingdom",
    hasPhysicalOffice: true,
    pinLeft: "38%",
    pinTop: "24%",
  },
  {
    id: "usa",
    code: "US",
    name: "USA",
    pinCode: "United States",
    cardLabel: "USA Regional Hub",
    address: "New York, United States",
    hasPhysicalOffice: true,
    pinLeft: "22%",
    pinTop: "38%",
  },
  {
    id: "uae",
    code: "AE",
    name: "UAE",
    pinCode: "United Arab Emirates",
    cardLabel: "UAE Regional Office",
    address: "Abu Dhabi, United Arab Emirates",
    hasPhysicalOffice: true,
    pinLeft: "61%",
    pinTop: "50%",
  },
  {
    id: "hk",
    code: "HK",
    name: "Hong Kong",
    pinCode: "Hong Kong",
    cardLabel: "Hong Kong Office",
    address: "Hong Kong",
    hasPhysicalOffice: true,
    pinLeft: "81%",
    pinTop: "50%",
  },
  {
    id: "netherlands",
    code: "NL",
    name: "Netherlands",
    pinCode: "Netherlands",
    cardLabel: "Netherlands Delivery Coverage",
    address: "Amsterdam, Netherlands",
    pinLeft: "48%",
    pinTop: "23%",
  },
  {
    id: "germany",
    code: "DE",
    name: "Germany",
    pinCode: "Germany",
    cardLabel: "Germany Delivery Coverage",
    address: "Berlin, Germany",
    pinLeft: "55%",
    pinTop: "28%",
  },
  {
    id: "italy",
    code: "IT",
    name: "Italy",
    pinCode: "Italy",
    cardLabel: "Italy Delivery Coverage",
    address: "Rome, Italy",
    pinLeft: "54%",
    pinTop: "39%",
  },
  {
    id: "denmark",
    code: "DK",
    name: "Denmark",
    pinCode: "Denmark",
    cardLabel: "Denmark Delivery Coverage",
    address: "Copenhagen, Denmark",
    pinLeft: "52%",
    pinTop: "17%",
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
    tagline: "Multi-Site Resource Allocation & Conflict-Free Appointment Orchestration",
    categoryLabel: "Workforce & Booking",
    category: "enterprise",
    description:
      "Automated resource allocation, appointment routing, and calendar orchestration.",
    overview:
      "Easy Scheduler gives distributed service organizations a centralized scheduling backbone. Coordinators manage practitioner shifts, room availability, and client bookings across offices in real time while automated rules prevent overlapping assignments.",
    imageSrc: "/images/easy-scheduler.png",
    imageAlt: "Easy Scheduler UI dashboard preview",
    highlights: [
      {
        title: "Real-Time Conflict Prevention",
        detail:
          "Enforces staff availability, location capacity, and buffer windows automatically before confirming bookings.",
      },
      {
        title: "Multi-Branch Rostering",
        detail:
          "Coordinate teams across regional offices from unified daily, weekly, and resource timeline grids.",
      },
      {
        title: "Automated Alerts & Reminders",
        detail:
          "Keep staff and clients updated on booking confirmations, schedule changes, and shift swaps.",
      },
      {
        title: "Utilization Reporting",
        detail:
          "Track peak demand slots, team capacity, and regional appointment throughput effortlessly.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Workforce & Booking" },
      { label: "Deployment", value: "Cloud SaaS / Dedicated" },
      { label: "Platforms", value: "Web & Mobile Responsive" },
      { label: "Integration", value: "REST API & Webhooks" },
    ],
    gallery: [
      {
        src: "/images/easy-scheduler.png",
        alt: "Easy Scheduler live calendar dashboard",
        caption: "Unified Multi-Team Scheduling Board",
      },
      {
        src: "/images/hero-bento.jpg",
        alt: "Scheduling analytics overview monitor",
        caption: "Capacity & Utilization Analytics",
      },
      {
        src: "/images/gallery-sprint.jpg",
        alt: "Operations team planning schedule workflows",
        caption: "Coordinated Multi-Office Rollout",
      },
    ],
    relatedCaseStudyId: "easy-scheduler-orchestration",
  },
  {
    id: "arogyo",
    title: "Arogyo",
    tagline: "Transparent Cross-Border Healthcare Guidance & Clinical Coordination",
    categoryLabel: "Digital Healthcare",
    category: "healthcare",
    description:
      "Connected healthcare platform uniting patient records, diagnostics, and clinical scheduling.",
    overview:
      "Built in collaboration with the Indo-Bangla Council For Commercial & Cultural Collaboration, Arogyo helps patients traveling from Bangladesh access medical care in Kolkata through transparent, zero-fee facilitation—eliminating middlemen and guiding families smoothly through hospitals, diagnostics, and appointments.",
    imageSrc: "/images/product-arogyo.jpg",
    imageAlt: "Arogyo healthcare platform preview",
    highlights: [
      {
        title: "Verified Hospital & Doctor Directory",
        detail:
          "Connects patients directly with vetted medical institutions and specialist departments without intermediaries.",
      },
      {
        title: "Guided Patient Onboarding",
        detail:
          "Structured intake and case coordination help families plan consultations, diagnostics, and follow-ups.",
      },
      {
        title: "Unified Clinical Records",
        detail:
          "Organizes referrals, diagnostic summaries, and visit schedules in one accessible patient record.",
      },
      {
        title: "Transparent Care Facilitation",
        detail:
          "Provides clear communication and trustworthy support throughout every stage of cross-border treatment.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Digital Healthcare" },
      { label: "Deployment", value: "Web & Mobile Portal" },
      { label: "Focus Region", value: "India & Bangladesh" },
      { label: "Core Stack", value: "React · Node.js · PostgreSQL" },
    ],
    gallery: [
      {
        src: "/images/product-arogyo.jpg",
        alt: "Arogyo healthcare platform interface",
        caption: "Patient Coordination & Care Portal",
      },
      {
        src: "/images/portfolio-live-long.jpg",
        alt: "Health tracking and clinical metrics view",
        caption: "Diagnostic & Wellness Continuity",
      },
      {
        src: "/images/hero-bento.jpg",
        alt: "Healthcare operations analytics view",
        caption: "Hospital Network Overview",
      },
    ],
    relatedCaseStudyId: "arogyo-clinical-platform",
  },
  {
    id: "live-long",
    title: "Live Long",
    tagline: "Preventive Wellness Monitoring & Everyday Personal Health Tracking",
    categoryLabel: "Wellness & Health",
    category: "healthcare",
    description:
      "Preventive wellness and personal health tracking suite for everyday care.",
    overview:
      "Live Long empowers individuals and care programs to stay proactive about daily health habits. By bringing vital logs, medication reminders, and wellness milestones into an intuitive interface, users build sustainable routines between clinical checkups.",
    imageSrc: "/images/portfolio-live-long.jpg",
    imageAlt: "Live Long wellness suite preview",
    highlights: [
      {
        title: "Daily Vitals & Activity Logs",
        detail:
          "Track blood pressure, glucose, sleep, and daily movement trends in clean visual timelines.",
      },
      {
        title: "Medication & Habit Reminders",
        detail:
          "Timely schedules help users stay consistent with prescriptions and preventive wellness goals.",
      },
      {
        title: "Shareable Health Summaries",
        detail:
          "Export organized wellness history snapshots ahead of routine physician consultations.",
      },
      {
        title: "Family Care Profiles",
        detail:
          "Monitor wellness milestones for aging parents and dependents from a single account.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Wellness & Health" },
      { label: "Deployment", value: "Mobile-First Web & App" },
      { label: "Audience", value: "Consumers & Care Programs" },
      { label: "Architecture", value: "Cloud API & Secure Storage" },
    ],
    gallery: [
      {
        src: "/images/portfolio-live-long.jpg",
        alt: "Live Long personal health suite",
        caption: "Preventive Health & Vitals Dashboard",
      },
      {
        src: "/images/product-arogyo.jpg",
        alt: "Connected clinical care integration",
        caption: "Care Provider Alignment",
      },
      {
        src: "/images/hero-bento.jpg",
        alt: "Wellness analytics trend view",
        caption: "Longitudinal Wellness Trends",
      },
    ],
  },
  {
    id: "ezy-baskets",
    title: "Ezy Baskets",
    tagline: "Omnichannel Grocery & Retail Commerce With Live Last-Mile Dispatch",
    categoryLabel: "E-Commerce & Retail",
    category: "commerce",
    description:
      "Omnichannel grocery and retail commerce engine with live inventory and dispatch.",
    overview:
      "Ezy Baskets unites web storefronts, mobile shopping apps, in-store picking, and last-mile rider dispatch on one real-time inventory core. Retail operators eliminate stock mismatches while giving shoppers rapid checkout and transparent order tracking.",
    imageSrc: "/images/product-ezy-baskets.jpg",
    imageAlt: "Ezy Baskets commerce engine preview",
    highlights: [
      {
        title: "Live Stock Reservations",
        detail:
          "Real-time inventory sync prevents overselling during weekend grocery surges and flash offers.",
      },
      {
        title: "Unified Web & Mobile Carts",
        detail:
          "Shared catalog, pricing, and promo logic keep web and mobile shopping experiences consistent.",
      },
      {
        title: "Store Picking & Rider Routing",
        detail:
          "Dedicated operational queues track item picking, packing, and live doorstep delivery milestones.",
      },
      {
        title: "Flexible Checkout & Wallets",
        detail:
          "Supports cards, UPI, digital wallets, and scheduled delivery time slots seamlessly.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "E-Commerce & Retail" },
      { label: "Deployment", value: "Web + iOS & Android" },
      { label: "Core Stack", value: "Next.js · Flutter · Redis" },
      { label: "Fulfillment", value: "Live Picking & Dispatch" },
    ],
    gallery: [
      {
        src: "/images/product-ezy-baskets.jpg",
        alt: "Ezy Baskets storefront preview",
        caption: "Omnichannel Retail Storefront",
      },
      {
        src: "/images/portfolio-a2z-cart.jpg",
        alt: "Catalog merchandising interface",
        caption: "Category & Inventory Merchandising",
      },
      {
        src: "/images/hero-bento.jpg",
        alt: "Retail throughput metrics",
        caption: "Order & Fulfillment Insights",
      },
    ],
    relatedCaseStudyId: "ezy-baskets-omnichannel",
  },
  {
    id: "tabotel",
    title: "TaboTel",
    tagline: "Centralized Hospitality Operations, Room Readiness & Folio Billing",
    categoryLabel: "Hospitality Operations",
    category: "enterprise",
    description:
      "Hospitality and property operations management platform for multi-site teams.",
    overview:
      "TaboTel streamlines daily hotel and resort operations across front-desk reservations, housekeeping dispatch, and automated guest billing. Multi-property operators gain instant portfolio visibility and faster room turnarounds.",
    imageSrc: "/images/portfolio-tabotel.jpg",
    imageAlt: "TaboTel hospitality platform preview",
    highlights: [
      {
        title: "Live Room Status Board",
        detail:
          "Track occupied, checked-out, cleaning, and inspected rooms across floors in real time.",
      },
      {
        title: "Automated Housekeeping Queues",
        detail:
          "Check-outs trigger cleaning assignments automatically so reception clears incoming guests faster.",
      },
      {
        title: "Consolidated Guest Folios",
        detail:
          "Merge room tariffs, dining charges, taxes, and corporate splits into accurate check-out bills.",
      },
      {
        title: "Multi-Property Analytics",
        detail:
          "Compare occupancy, ADR, and operational SLAs across every hotel location from one dashboard.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Hospitality Operations" },
      { label: "Deployment", value: "Multi-Property Cloud" },
      { label: "Core Stack", value: "React · Python · AWS" },
      { label: "Modules", value: "PMS · Housekeeping · Billing" },
    ],
    gallery: [
      {
        src: "/images/portfolio-tabotel.jpg",
        alt: "TaboTel hospitality workspace",
        caption: "Property & Front-Desk Operations",
      },
      {
        src: "/images/portfolio-ezy-complex.jpg",
        alt: "Facility and room maintenance tracking",
        caption: "Room Readiness & Maintenance",
      },
      {
        src: "/images/hero-bento.jpg",
        alt: "Hospitality occupancy analytics",
        caption: "Portfolio Occupancy Reporting",
      },
    ],
    relatedCaseStudyId: "tabotel-hospitality-suite",
  },
  {
    id: "the-copy",
    title: "The Copy",
    tagline: "Editorial Workflow Automation & Multi-Channel Digital Publishing",
    categoryLabel: "Digital Publishing",
    category: "media-edtech",
    description:
      "Digital publishing and editorial workflow automation for modern newsrooms.",
    overview:
      "The Copy equips digital publications and content teams with structured drafting, multi-stage editorial review, and scheduled publishing pipelines. Editors collaborate cleanly from pitch to publication without version confusion.",
    imageSrc: "/images/portfolio-the-copy.jpg",
    imageAlt: "The Copy publishing platform preview",
    highlights: [
      {
        title: "Structured Editorial Stages",
        detail:
          "Move stories smoothly through pitch, draft, copy-edit, legal review, and scheduled release.",
      },
      {
        title: "Media Asset Organization",
        detail:
          "Attach verified imagery, captions, credits, and SEO metadata right inside each story workspace.",
      },
      {
        title: "Role-Based Newsroom Approvals",
        detail:
          "Clear sign-off gates ensure only approved articles publish to live reader channels.",
      },
      {
        title: "Reader Engagement Metrics",
        detail:
          "Monitor publication cadence, section performance, and audience reach across topics.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Digital Publishing" },
      { label: "Deployment", value: "Cloud Editorial CMS" },
      { label: "Workflow", value: "Draft · Review · Publish" },
      { label: "Channels", value: "Web & Syndication Feeds" },
    ],
    gallery: [
      {
        src: "/images/portfolio-the-copy.jpg",
        alt: "The Copy editorial dashboard",
        caption: "Newsroom & Publishing Pipeline",
      },
      {
        src: "/images/portfolio-prashno-uttor.jpg",
        alt: "Structured content categorization",
        caption: "Topic & Tag Taxonomy",
      },
      {
        src: "/images/gallery-studio.jpg",
        alt: "Collaborative editorial team environment",
        caption: "Cross-Team Content Collaboration",
      },
    ],
  },
  {
    id: "a2z-cart",
    title: "A2Z Cart",
    tagline: "Scalable Multi-Vendor Marketplace & Automated Seller Settlements",
    categoryLabel: "Multi-Vendor Commerce",
    category: "commerce",
    description: "Scalable multi-category marketplace and unified checkout engine.",
    overview:
      "A2Z Cart powers multi-merchant online marketplaces where independent sellers onboard catalogs, manage fulfillment, and receive automated commission-adjusted payouts while customers enjoy one unified shopping cart.",
    imageSrc: "/images/portfolio-a2z-cart.jpg",
    imageAlt: "A2Z Cart marketplace preview",
    highlights: [
      {
        title: "Self-Service Seller Portals",
        detail:
          "Merchants upload SKUs in bulk, configure shipping tiers, and track live orders independently.",
      },
      {
        title: "Automated Order Splitting",
        detail:
          "Multi-seller baskets split seamlessly into merchant-level fulfillment queues behind a single payment.",
      },
      {
        title: "Transparent Payout Ledgers",
        detail:
          "Rule-based settlement reports calculate commissions, taxes, and vendor payouts automatically.",
      },
      {
        title: "High-Speed Faceted Search",
        detail:
          "Fast filtering by category, brand, price, and availability across expansive vendor catalogs.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Multi-Vendor Commerce" },
      { label: "Deployment", value: "Scalable Cloud Platform" },
      { label: "Core Stack", value: "Next.js · Node.js · PostgreSQL" },
      { label: "Payments", value: "Unified Checkout & Split Ledger" },
    ],
    gallery: [
      {
        src: "/images/portfolio-a2z-cart.jpg",
        alt: "A2Z Cart marketplace interface",
        caption: "Multi-Vendor Storefront & Checkout",
      },
      {
        src: "/images/product-ezy-baskets.jpg",
        alt: "Retail order orchestration view",
        caption: "Merchant Fulfillment Queues",
      },
      {
        src: "/images/hero-bento.jpg",
        alt: "Marketplace GMV analytics",
        caption: "Marketplace Revenue & Payout Analytics",
      },
    ],
    relatedCaseStudyId: "a2z-cart-marketplace",
  },
  {
    id: "quikchek",
    title: "Quikchek",
    tagline: "Mobile Field Inspections, Photo Evidence & Automated SLA Audits",
    categoryLabel: "Audit & Compliance",
    category: "enterprise",
    description: "Rapid verification, field inspection, and compliance auditing platform.",
    overview:
      "Quikchek replaces paper inspection clipboards with offline-capable mobile checklists, weighted compliance scoring, and closed-loop corrective action tracking for distributed operations teams.",
    imageSrc: "/images/portfolio-quikchek.jpg",
    imageAlt: "Quikchek compliance platform preview",
    highlights: [
      {
        title: "Offline-Ready Checklists",
        detail:
          "Field auditors complete inspections and capture photo proof even in zero-signal environments.",
      },
      {
        title: "Automated Risk Scoring",
        detail:
          "Weighted audit rules calculate site compliance scores instantly and flag critical SLA breaches.",
      },
      {
        title: "Corrective Ticket Tracking",
        detail:
          "Failed checks generate follow-up tasks with deadlines and photo-verified closure.",
      },
      {
        title: "Instant PDF Audit Reports",
        detail:
          "Export clean, timestamped executive audit summaries the moment inspections sync.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Audit & Compliance" },
      { label: "Deployment", value: "Mobile App + Web Console" },
      { label: "Core Stack", value: "React Native · Node.js · MongoDB" },
      { label: "Reliability", value: "Offline-First Sync Engine" },
    ],
    gallery: [
      {
        src: "/images/portfolio-quikchek.jpg",
        alt: "Quikchek field audit interface",
        caption: "Digital Inspection & Scoring Console",
      },
      {
        src: "/images/product-indent.jpg",
        alt: "Compliance workflow tracking",
        caption: "Corrective Action & SLA Workflows",
      },
      {
        src: "/images/hero-bento.jpg",
        alt: "Site compliance analytics",
        caption: "Regional Audit Scorecards",
      },
    ],
    relatedCaseStudyId: "quikchek-compliance-engine",
  },
  {
    id: "probashi",
    title: "Probashi",
    tagline: "Cross-Border Community Services, Directory & Diaspora Support Portal",
    categoryLabel: "Community Portal",
    category: "media-edtech",
    description:
      "Cross-border diaspora services, directory, and community engagement portal.",
    overview:
      "Probashi connects diaspora communities with trusted local services, cultural directories, and verified support resources across borders—making essential information easy to discover and navigate.",
    imageSrc: "/images/portfolio-probashi.jpg",
    imageAlt: "Probashi community portal preview",
    highlights: [
      {
        title: "Verified Service Directories",
        detail:
          "Curated listings help community members find trusted legal, travel, healthcare, and housing support.",
      },
      {
        title: "Regional Community Hubs",
        detail:
          "Browse announcements, events, and essential guides filtered by city and country.",
      },
      {
        title: "Member Discussions & Q&A",
        detail:
          "Moderated community channels support practical peer advice and newcomer onboarding.",
      },
      {
        title: "Multilingual Accessibility",
        detail:
          "Clean navigation designed for comfortable reading across desktop and mobile devices.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Community Portal" },
      { label: "Deployment", value: "Responsive Web Platform" },
      { label: "Audience", value: "Global Diaspora Networks" },
      { label: "Capabilities", value: "Directories · Events · Guides" },
    ],
    gallery: [
      {
        src: "/images/portfolio-probashi.jpg",
        alt: "Probashi community platform preview",
        caption: "Community Portal & Resource Directory",
      },
      {
        src: "/images/gallery-architecture.jpg",
        alt: "Global diaspora summit event",
        caption: "Community Events & Gatherings",
      },
      {
        src: "/images/portfolio-the-copy.jpg",
        alt: "Editorial community guides",
        caption: "Curated Regional Guides",
      },
    ],
  },
  {
    id: "e2-score",
    title: "E2 Score",
    tagline: "Real-Time Performance Scoring, Benchmarking & Assessment Analytics",
    categoryLabel: "Analytics & Scoring",
    category: "enterprise",
    description:
      "Real-time performance scoring, benchmarking, and assessment analytics.",
    overview:
      "E2 Score turns structured evaluations and operational KPIs into clear, real-time performance benchmarks. Organizations track progress across cohorts, departments, and assessment cycles with transparent scoring rules.",
    imageSrc: "/images/portfolio-e2-score.jpg",
    imageAlt: "E2 Score analytics platform preview",
    highlights: [
      {
        title: "Configurable Scoring Rubrics",
        detail:
          "Define weighted criteria and automated grading rules tailored to academic or enterprise evaluations.",
      },
      {
        title: "Cohort & Trend Benchmarking",
        detail:
          "Compare performance across teams, batches, and time periods with instant visual breakdowns.",
      },
      {
        title: "Automated Result Publishing",
        detail:
          "Deliver personalized scorecards and actionable feedback summaries immediately after evaluation.",
      },
      {
        title: "Exportable Executive Reports",
        detail:
          "Download structured analytics tables for leadership reviews and accreditation records.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Analytics & Scoring" },
      { label: "Deployment", value: "Cloud Analytics Suite" },
      { label: "Focus", value: "KPI & Assessment Scoring" },
      { label: "Reporting", value: "Live Dashboards & Exports" },
    ],
    gallery: [
      {
        src: "/images/portfolio-e2-score.jpg",
        alt: "E2 Score dashboard preview",
        caption: "Real-Time Scoring & Benchmarks",
      },
      {
        src: "/images/hero-bento.jpg",
        alt: "Performance analytics visualization",
        caption: "Cohort Trend Comparison",
      },
      {
        src: "/images/portfolio-quikchek.jpg",
        alt: "Weighted evaluation rules",
        caption: "Automated Rubric Evaluations",
      },
    ],
  },
  {
    id: "ezy-complex",
    title: "Ezy Complex",
    tagline: "Residential & Commercial Society Management, Billing & Visitor Control",
    categoryLabel: "Facility Management",
    category: "enterprise",
    description:
      "Residential and commercial facility management, billing, and resident portal.",
    overview:
      "Ezy Complex simplifies everyday operations for gated communities, apartment associations, and commercial complexes—uniting maintenance billing, complaint ticketing, amenity booking, and gate security in one platform.",
    imageSrc: "/images/portfolio-ezy-complex.jpg",
    imageAlt: "Ezy Complex facility management preview",
    highlights: [
      {
        title: "Automated Maintenance Billing",
        detail:
          "Generate monthly society invoices, track dues, and issue instant digital payment receipts.",
      },
      {
        title: "Resident Helpdesk & Tickets",
        detail:
          "Log plumbing, electrical, or common-area requests with live technician assignment and SLA tracking.",
      },
      {
        title: "Visitor & Gate Management",
        detail:
          "Approve guests, deliveries, and service staff digitally with timestamped entry logs.",
      },
      {
        title: "Notices & Amenity Booking",
        detail:
          "Broadcast society announcements and manage shared clubhouse or parking reservations cleanly.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Facility Management" },
      { label: "Deployment", value: "Resident App + Admin Web" },
      { label: "Audience", value: "Residential & Commercial Complexes" },
      { label: "Modules", value: "Billing · Helpdesk · Gate Logs" },
    ],
    gallery: [
      {
        src: "/images/portfolio-ezy-complex.jpg",
        alt: "Ezy Complex society management portal",
        caption: "Community & Facility Admin Console",
      },
      {
        src: "/images/portfolio-tabotel.jpg",
        alt: "Unit and maintenance tracking",
        caption: "Maintenance & Asset Dispatch",
      },
      {
        src: "/images/easy-scheduler.png",
        alt: "Amenity reservation calendar",
        caption: "Shared Amenity Scheduling",
      },
    ],
  },
  {
    id: "indent-management-system",
    title: "Indent Management System",
    tagline: "Multi-Tier Procurement Requisitions, Approvals & ERP Ledger Sync",
    categoryLabel: "Enterprise Supply Chain",
    category: "enterprise",
    description:
      "End-to-end procurement requisition, multi-tier approval workflows, and vendor fulfillment tracking.",
    overview:
      "Indent Management System modernizes internal material requisitions across multi-warehouse enterprises. Site teams raise digital indents against live stock balances while finance and procurement approve, issue POs, and reconcile dispatches seamlessly.",
    imageSrc: "/images/product-indent.jpg",
    imageAlt: "Indent Management System dashboard preview",
    highlights: [
      {
        title: "Multi-Tier Approval Workflows",
        detail:
          "Route material requests automatically based on budget thresholds, department, and site rules.",
      },
      {
        title: "Live Warehouse Stock Visibility",
        detail:
          "Check inter-depot inventory availability before triggering external vendor purchases.",
      },
      {
        title: "Direct ERP Ledger Integration",
        detail:
          "Sync approved indents, purchase orders, and goods-receipt notes straight to accounting ledgers.",
      },
      {
        title: "Timestamped Audit Trails",
        detail:
          "Maintain full compliance accountability across every requisition step and vendor delivery.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Enterprise Supply Chain" },
      { label: "Deployment", value: "Enterprise Cloud / On-Prem" },
      { label: "Core Stack", value: ".NET Core · TypeScript · AWS" },
      { label: "Integration", value: "ERP & Inventory Sync" },
    ],
    gallery: [
      {
        src: "/images/product-indent.jpg",
        alt: "Indent Management System approval dashboard",
        caption: "Procurement & Requisition Queue",
      },
      {
        src: "/images/hero-bento.jpg",
        alt: "Supply chain spend analytics",
        caption: "Department Spend & Stock Insights",
      },
      {
        src: "/images/gallery-architecture.jpg",
        alt: "Enterprise systems architecture team",
        caption: "ERP Integration Architecture",
      },
    ],
    relatedCaseStudyId: "indent-management-application",
  },
  {
    id: "prashno-uttor",
    title: "Prashno Uttor",
    tagline: "Chapter-Wise Question Bank, Verified MCQ Keys & Mock Exam Simulations",
    categoryLabel: "EdTech & Learning",
    category: "media-edtech",
    description:
      "Structured knowledge-sharing, assessment, and Q&A learning platform.",
    overview:
      "Prashno Uttor transforms board and competitive exam preparation by organizing past papers by syllabus chapter, pairing MCQs with verified answer keys, and providing timed mock simulations accessible across desktop, tablet, and mobile.",
    imageSrc: "/images/portfolio-prashno-uttor.jpg",
    imageAlt: "Prashno Uttor learning platform preview",
    highlights: [
      {
        title: "Chapter-Wise Question Bank",
        detail:
          "Filter questions cleanly by board, subject, chapter, and difficulty level for focused revision.",
      },
      {
        title: "Verified MCQ Answer Keys",
        detail:
          "Immediate scoring and clear explanations help students learn from mistakes independently.",
      },
      {
        title: "Timed Mock Exam Simulator",
        detail:
          "Practice under realistic exam-pattern constraints and timers to build speed and confidence.",
      },
      {
        title: "Anytime Multi-Device Access",
        detail:
          "Replace bulky printed test-paper books with searchable, continuously updated digital sets.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "EdTech & Learning" },
      { label: "Deployment", value: "Responsive Web Portal" },
      { label: "Core Stack", value: "Next.js · TypeScript · PostgreSQL" },
      { label: "Audience", value: "Students & Educators" },
    ],
    gallery: [
      {
        src: "/images/portfolio-prashno-uttor.jpg",
        alt: "Prashno Uttor digital question bank",
        caption: "Chapter-Wise Question & Quiz Bank",
      },
      {
        src: "/images/portfolio-e2-score.jpg",
        alt: "Student quiz scoring analytics",
        caption: "Instant MCQ Scoring & Progress",
      },
      {
        src: "/images/portfolio-indo-bangla.jpg",
        alt: "Digital study catalog integration",
        caption: "Structured Study Resources",
      },
    ],
    relatedCaseStudyId: "prashno-uttor-edtech",
  },
  {
    id: "indo-bangla-books",
    title: "Indo Bangla Books",
    tagline: "Cross-Border Digital Bookstore, Catalog Discovery & Order Fulfillment",
    categoryLabel: "Digital Bookstore",
    category: "commerce",
    description:
      "Cross-border digital bookstore, catalog distribution, and order fulfillment.",
    overview:
      "Indo Bangla Books connects readers, academic buyers, and publishers across India and Bangladesh through a dedicated digital bookstore featuring curated literary catalogs, author discovery, and tracked cross-border fulfillment.",
    imageSrc: "/images/portfolio-indo-bangla.jpg",
    imageAlt: "Indo Bangla Books bookstore preview",
    highlights: [
      {
        title: "Curated Literary & Academic Catalog",
        detail:
          "Discover titles across fiction, academic textbooks, reference works, and regional publishers.",
      },
      {
        title: "Author & Publisher Discovery",
        detail:
          "Fast search by ISBN, author, language, and imprint helps readers locate rare editions quickly.",
      },
      {
        title: "Cross-Border Order Tracking",
        detail:
          "Transparent shipping stages keep customers informed from warehouse dispatch through delivery.",
      },
      {
        title: "Publisher Inventory Controls",
        detail:
          "Manage stock availability, pricing tiers, and bulk institutional orders from one backend.",
      },
    ],
    deploymentSpecs: [
      { label: "Category", value: "Digital Bookstore" },
      { label: "Deployment", value: "E-Commerce Web Platform" },
      { label: "Region", value: "India & Bangladesh" },
      { label: "Fulfillment", value: "Tracked Book Distribution" },
    ],
    gallery: [
      {
        src: "/images/portfolio-indo-bangla.jpg",
        alt: "Indo Bangla Books storefront preview",
        caption: "Curated Book Storefront & Catalog",
      },
      {
        src: "/images/portfolio-a2z-cart.jpg",
        alt: "E-commerce checkout and cart",
        caption: "Streamlined Reader Checkout",
      },
      {
        src: "/images/portfolio-the-copy.jpg",
        alt: "Publishing and author collections",
        caption: "Publisher & Author Collections",
      },
    ],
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
    subtitle: "Digitizing Multi-Warehouse Requisitions & Procurement Approvals",
    categoryLabel: "Enterprise Supply Chain",
    domain: "enterprise",
    summary:
      "Automated multi-warehouse requisition approvals and ERP ledger synchronization.",
    executiveSummary:
      "Regional warehouses and procurement teams relied on disconnected spreadsheets and paper indent slips to request materials, track stock levels, and clear vendor bills. 2S Global Technologies engineered a centralized Indent Management Application that connects site requisitions, multi-tier finance sign-offs, and ERP accounting in one auditable workflow.",
    challenge:
      "Paper-based requisition approvals caused inventory bottlenecks across regional warehouses.",
    problemPoints: [
      {
        title: "Fragmented Approval Chains",
        detail:
          "Manual email threads and physical sign-off sheets delayed urgent material requests across distributed depots.",
      },
      {
        title: "Limited Stock Visibility",
        detail:
          "Site managers could not verify available warehouse balances before raising new purchase indents.",
      },
      {
        title: "Reconciliation Errors",
        detail:
          "Re-keying approved requisitions into the ERP ledger created duplicate entries and invoice mismatches.",
      },
      {
        title: "Missing Audit History",
        detail:
          "Operations leads lacked timestamped visibility into who approved, modified, or held each order.",
      },
    ],
    solution:
      "Built a role-based Indent Management Application with multi-tier audit trails and real-time ERP ledger sync.",
    solutionFeatures: [
      {
        title: "Configurable Approval Routing",
        detail:
          "Threshold-driven approval matrices automatically route indents to department heads and finance controllers.",
      },
      {
        title: "Live Inventory Checks",
        detail:
          "Requisition forms surface real-time warehouse stock levels to prioritize internal transfers before purchasing.",
      },
      {
        title: "Two-Way ERP Synchronization",
        detail:
          "Approved indents convert directly into purchase orders and sync dispatch notes with financial ledgers.",
      },
      {
        title: "Immutable Audit Logs",
        detail:
          "Every status transition, comment, and attachment is logged with user identity and timestamps.",
      },
    ],
    outcome:
      "Real-time procurement visibility from requisition through vendor dispatch and invoice reconciliation.",
    impactOutcomes: [
      {
        title: "Faster Requisition Turnaround",
        detail:
          "Eliminated physical handoffs so site teams receive approval decisions in a single unified queue.",
      },
      {
        title: "Accurate Ledger Alignment",
        detail:
          "Direct ERP integration removed manual re-entry between warehouse operations and finance.",
      },
      {
        title: "Complete Compliance Readiness",
        detail:
          "Role-based permissions and searchable audit trails simplified internal and external procurement reviews.",
      },
    ],
    tags: [".NET Core", "TypeScript", "AWS"],
    imageSrc: "/images/product-indent.jpg",
    imageAlt: "Indent Management Application case study preview",
  },
  {
    id: "easy-scheduler-orchestration",
    title: "Easy Scheduler",
    subtitle: "Conflict-Free Multi-Location Rostering & Appointment Routing",
    categoryLabel: "Workforce & Booking",
    domain: "enterprise",
    summary: "Unified multi-location rostering with real-time conflict resolution.",
    executiveSummary:
      "Service organizations operating across multiple branches needed an intelligent way to coordinate staff shifts, room capacity, and client appointments. 2S Global Technologies built Easy Scheduler to replace static spreadsheets with a real-time scheduling core that enforces availability rules automatically.",
    challenge:
      "Distributed service teams struggled with overlapping bookings and manual shift allocation.",
    problemPoints: [
      {
        title: "Double-Booked Resources",
        detail:
          "Local coordinators managed separate calendars, leading to overlapping client appointments and room clashes.",
      },
      {
        title: "Rigid Shift Updates",
        detail:
          "Last-minute staff absences required hours of phone calls to rebalance regional coverage.",
      },
      {
        title: "No Cross-Branch Overview",
        detail:
          "Operations managers lacked a live view of utilization rates across offices and field teams.",
      },
      {
        title: "Manual Client Reminders",
        detail:
          "Missed appointments increased when confirmation and reschedule alerts were sent manually.",
      },
    ],
    solution:
      "Engineered a drag-and-drop scheduling core with automated availability rules and instant notifications.",
    solutionFeatures: [
      {
        title: "Constraint-Aware Calendar Engine",
        detail:
          "Validates staff skills, working hours, buffer times, and location capacity before confirming any slot.",
      },
      {
        title: "Interactive Resource Timeline",
        detail:
          "Drag-and-drop views across daily, weekly, and multi-site grids let dispatchers reassign tasks cleanly.",
      },
      {
        title: "Automated Notifications",
        detail:
          "Instant alerts keep practitioners and clients synchronized on confirmations, swaps, and cancellations.",
      },
      {
        title: "Utilization Analytics",
        detail:
          "Built-in reporting highlights peak booking windows, idle capacity, and regional workload balance.",
      },
    ],
    outcome:
      "Eliminated double-bookings and streamlined resource utilization across regional offices.",
    impactOutcomes: [
      {
        title: "Zero Overlapping Allocations",
        detail:
          "Server-side conflict checks prevent duplicate bookings across concurrent coordinator sessions.",
      },
      {
        title: "Balanced Team Workloads",
        detail:
          "Centralized visibility helps managers distribute shifts fairly and handle absences within minutes.",
      },
      {
        title: "Reliable Client Attendance",
        detail:
          "Consistent confirmation workflows cut scheduling friction for both staff and customers.",
      },
    ],
    tags: ["React", "Node.js", "PostgreSQL"],
    imageSrc: "/images/easy-scheduler.png",
    imageAlt: "Easy Scheduler workforce orchestration preview",
  },
  {
    id: "arogyo-clinical-platform",
    title: "Arogyo Clinical Platform",
    subtitle: "Connecting Patient Intake, Diagnostics & Clinical Scheduling",
    categoryLabel: "Digital Healthcare",
    domain: "health-ed",
    summary:
      "Connected patient intake, diagnostics, and practitioner scheduling across clinics.",
    executiveSummary:
      "Multi-clinic healthcare providers faced disconnected reception desks, paper lab slips, and siloed patient histories. 2S Global Technologies designed and built the Arogyo Clinical Platform to unify patient registration, practitioner calendars, and diagnostic workflows in a single clinical workspace.",
    challenge:
      "Fragmented appointment calendars and disconnected diagnostic records slowed down patient care.",
    problemPoints: [
      {
        title: "Siloed Patient Records",
        detail:
          "Clinicians at one branch lacked immediate access to prior consultations and diagnostic reports from another.",
      },
      {
        title: "Slow Front-Desk Intake",
        detail:
          "Manual registration forms created lobby bottlenecks during peak outpatient consultation hours.",
      },
      {
        title: "Disconnected Lab Handoffs",
        detail:
          "Diagnostic orders and completed test results required manual follow-up between clinics and labs.",
      },
      {
        title: "Inconsistent Follow-Up Tracking",
        detail:
          "Care coordinators had no structured queue to monitor returning visits and pending reports.",
      },
    ],
    solution:
      "Delivered a unified healthcare portal combining digital patient records, lab workflows, and clinical scheduling.",
    solutionFeatures: [
      {
        title: "Centralized Patient Profiles",
        detail:
          "Structured longitudinal records bring visit notes, prescriptions, and lab attachments into one view.",
      },
      {
        title: "Clinic & Doctor Scheduling",
        detail:
          "Real-time slot management coordinates consultation rooms, specialist rosters, and walk-in queues.",
      },
      {
        title: "Integrated Diagnostic Routing",
        detail:
          "Digital test requisitions link directly to lab processing queues and attach results back to the patient chart.",
      },
      {
        title: "Role-Scoped Clinical Access",
        detail:
          "Granular permissions separate front-desk reception, physicians, and laboratory staff responsibilities.",
      },
    ],
    outcome:
      "Streamlined multi-clinic coordination and unified digital patient intake.",
    impactOutcomes: [
      {
        title: "Faster Consultation Prep",
        detail:
          "Physicians review complete patient histories and lab outcomes before the appointment begins.",
      },
      {
        title: "Smoother Outpatient Flow",
        detail:
          "Digital intake and unified queues reduce waiting-room congestion across participating clinics.",
      },
      {
        title: "Connected Care Continuity",
        detail:
          "Patients move seamlessly between primary consultations and diagnostics without repeated paperwork.",
      },
    ],
    tags: ["React", "Node.js", "PostgreSQL"],
    imageSrc: "/images/product-arogyo.jpg",
    imageAlt: "Arogyo clinical healthcare platform preview",
  },
  {
    id: "ezy-baskets-omnichannel",
    title: "Ezy Baskets Omnichannel",
    subtitle: "Synchronizing Web Storefronts, Mobile Ordering & Live Dispatch",
    categoryLabel: "E-Commerce & Mobile",
    domain: "commerce",
    summary: "Synchronized storefront, mobile ordering, and live last-mile dispatch.",
    executiveSummary:
      "High-volume grocery and retail operators needed web and mobile storefronts backed by real-time shelf inventory and rider dispatch. 2S Global Technologies engineered Ezy Baskets Omnichannel so catalog pricing, stock counts, and delivery tracking stay synchronized from cart to doorstep.",
    challenge:
      "Disconnected web storefronts and mobile ordering flows struggled with live stock accuracy.",
    problemPoints: [
      {
        title: "Out-of-Sync Inventory",
        detail:
          "Batch catalog updates meant customers frequently ordered items that had already sold out in-store.",
      },
      {
        title: "Separate Web & App Backends",
        detail:
          "Maintaining distinct promotional rules and pricing across web and mobile duplicated merchandising work.",
      },
      {
        title: "Opaque Order Fulfillment",
        detail:
          "Customers and support teams lacked live status visibility once orders moved to picking and dispatch.",
      },
      {
        title: "Peak-Hour Checkout Latency",
        detail:
          "Weekend grocery spikes slowed cart updates and payment confirmation flows.",
      },
    ],
    solution:
      "Built a unified commerce core powering web and mobile apps with live inventory and dispatch tracking.",
    solutionFeatures: [
      {
        title: "Shared Headless Commerce API",
        detail:
          "A single catalog, pricing, and promotion engine serves both the Next.js storefront and Flutter mobile apps.",
      },
      {
        title: "Redis-Backed Stock Reservations",
        detail:
          "High-speed inventory locking prevents overselling during concurrent checkout spikes.",
      },
      {
        title: "Picker & Rider Dispatch Module",
        detail:
          "Real-time status events guide store picking, batching, and live last-mile delivery tracking.",
      },
      {
        title: "Resilient Payment Orchestration",
        detail:
          "Idempotent payment callbacks ensure reliable order confirmation even on unstable mobile networks.",
      },
    ],
    outcome:
      "Consistent checkout reliability and synchronized catalog management across every sales channel.",
    impactOutcomes: [
      {
        title: "Real-Time Stock Accuracy",
        detail:
          "Live inventory reservations cut post-order substitutions and fulfillment cancellations.",
      },
      {
        title: "Unified Merchandising",
        detail:
          "Catalog updates and flash promotions publish once and reflect immediately across web and mobile.",
      },
      {
        title: "Transparent Last-Mile Delivery",
        detail:
          "Live order milestones give customers clear expectations from packing through arrival.",
      },
    ],
    tags: ["Next.js", "Flutter", "Redis"],
    imageSrc: "/images/product-ezy-baskets.jpg",
    imageAlt: "Ezy Baskets omnichannel retail preview",
  },
  {
    id: "a2z-cart-marketplace",
    title: "A2Z Cart Marketplace",
    subtitle: "High-Concurrency Multi-Vendor Catalog & Split Settlements",
    categoryLabel: "Multi-Vendor Commerce",
    domain: "commerce",
    summary: "High-concurrency multi-vendor catalog and unified payment checkout.",
    executiveSummary:
      "Growing multi-category marketplaces must let hundreds of independent sellers manage catalogs while giving shoppers a single seamless checkout. 2S Global Technologies architected A2Z Cart Marketplace to combine vendor self-service portals, automated commission splitting, and high-throughput order routing.",
    challenge:
      "Independent merchants needed a shared marketplace supporting split settlements and real-time order routing.",
    problemPoints: [
      {
        title: "Complex Multi-Seller Carts",
        detail:
          "Orders containing items from multiple merchants required clean sub-order splitting and tax handling.",
      },
      {
        title: "Manual Vendor Payouts",
        detail:
          "Reconciling commissions, refunds, and shipping deductions across sellers consumed finance bandwidth.",
      },
      {
        title: "Slow Merchant Onboarding",
        detail:
          "New sellers needed guided SKU uploads and storefront verification without engineering intervention.",
      },
      {
        title: "Traffic Surge Bottlenecks",
        detail:
          "Promotional campaigns placed heavy read and search loads across thousands of multi-vendor SKUs.",
      },
    ],
    solution:
      "Architected a scalable multi-vendor commerce engine with automated payouts and vendor fulfillment dashboards.",
    solutionFeatures: [
      {
        title: "Vendor Self-Service Workspace",
        detail:
          "Merchants manage bulk product listings, stock thresholds, pricing tiers, and shipment labels independently.",
      },
      {
        title: "Automated Order Splitting",
        detail:
          "Single shopper checkouts automatically partition into vendor-specific fulfillment queues with unified tracking.",
      },
      {
        title: "Commission & Payout Ledger",
        detail:
          "Rule-based settlement statements compute platform fees, taxes, and net vendor disbursements transparently.",
      },
      {
        title: "Faceted Catalog Search",
        detail:
          "Indexed category filtering delivers fast product discovery across large multi-merchant inventories.",
      },
    ],
    outcome:
      "Enabled rapid merchant onboarding and reliable peak-traffic checkout performance.",
    impactOutcomes: [
      {
        title: "Faster Seller Activation",
        detail:
          "Standardized onboarding workflows let new merchants publish verified catalogs quickly.",
      },
      {
        title: "Automated Financial Clarity",
        detail:
          "Transparent payout ledgers eliminate manual spreadsheet reconciliation for marketplace finance teams.",
      },
      {
        title: "Dependable Campaign Stability",
        detail:
          "Optimized database indexing and caching keep checkout flows responsive under promotional load.",
      },
    ],
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    imageSrc: "/images/portfolio-a2z-cart.jpg",
    imageAlt: "A2Z Cart multi-vendor marketplace preview",
  },
  {
    id: "tabotel-hospitality-suite",
    title: "TaboTel Hospitality Suite",
    subtitle: "Centralized Property Inventory, Housekeeping & Guest Billing",
    categoryLabel: "Hospitality Operations",
    domain: "enterprise",
    summary: "Centralized property inventory, housekeeping dispatch, and guest billing.",
    executiveSummary:
      "Multi-property hospitality groups often juggle separate reservation tools, walkie-talkie housekeeping updates, and manual folio billing. 2S Global Technologies created the TaboTel Hospitality Suite to unify front-desk operations, room readiness tracking, and multi-site revenue reporting.",
    challenge:
      "Multi-property operators lacked unified visibility across front-desk bookings and room readiness.",
    problemPoints: [
      {
        title: "Delayed Room Turnaround",
        detail:
          "Front-desk staff lacked real-time status on which vacated rooms had been cleaned and inspected.",
      },
      {
        title: "Disconnected Property Reports",
        detail:
          "Leadership had to aggregate occupancy and ADR figures manually from individual hotel systems.",
      },
      {
        title: "Billing Adjustments Friction",
        detail:
          "Incidental charges, corporate rates, and split guest folios created check-out delays.",
      },
      {
        title: "Inconsistent Rate Parity",
        detail:
          "Updating seasonal room inventory across properties required repetitive manual edits.",
      },
    ],
    solution:
      "Developed a cloud property operations suite linking reservations, housekeeping tasks, and automated invoicing.",
    solutionFeatures: [
      {
        title: "Live Room Status Matrix",
        detail:
          "Front-desk and housekeeping teams view occupied, dirty, inspected, and ready rooms in real time.",
      },
      {
        title: "Housekeeping Task Dispatch",
        detail:
          "Check-outs automatically queue cleaning assignments and priority turnarounds for floor supervisors.",
      },
      {
        title: "Automated Folio & Tax Billing",
        detail:
          "Room tariffs, add-on services, and corporate invoicing consolidate cleanly into ready-to-print folios.",
      },
      {
        title: "Group-Wide Operations Dashboard",
        detail:
          "Executives monitor occupancy, revenue, and operational SLA metrics across all properties from one login.",
      },
    ],
    outcome:
      "Faster room turnaround and centralized reporting across distributed hospitality sites.",
    impactOutcomes: [
      {
        title: "Shorter Check-In Queues",
        detail:
          "Live housekeeping updates let reception assign freshly cleared rooms immediately.",
      },
      {
        title: "Portfolio-Wide Clarity",
        detail:
          "Consolidated dashboards give regional managers instant visibility across every hotel location.",
      },
      {
        title: "Streamlined Guest Checkout",
        detail:
          "Automated folio calculation reduces billing errors and speeds front-desk departures.",
      },
    ],
    tags: ["React", "Python", "AWS"],
    imageSrc: "/images/portfolio-tabotel.jpg",
    imageAlt: "TaboTel hospitality operations preview",
  },
  {
    id: "quikchek-compliance-engine",
    title: "Quikchek Compliance Engine",
    subtitle: "Offline-Ready Field Inspections & Automated SLA Audit Trails",
    categoryLabel: "Audit & Compliance",
    domain: "enterprise",
    summary: "Mobile-first field inspections with automated SLA verification trails.",
    executiveSummary:
      "Organizations managing dispersed facilities, retail outlets, or logistics hubs struggled to enforce consistent quality and safety audits with paper forms. 2S Global Technologies built Quikchek Compliance Engine to digitize field checklists, capture verified photo evidence, and generate instant compliance scorecards.",
    challenge:
      "Manual paper checklists delayed compliance reporting and obscured recurring site issues.",
    problemPoints: [
      {
        title: "Delayed Audit Visibility",
        detail:
          "Paper inspection sheets took days to reach regional managers, slowing corrective action.",
      },
      {
        title: "Unverified Field Submissions",
        detail:
          "Ops teams lacked timestamped photo proof and location context for completed site checks.",
      },
      {
        title: "Spotty Connectivity On-Site",
        detail:
          "Inspectors working in basements, warehouses, or remote yards lost progress when signal dropped.",
      },
      {
        title: "Unresolved Recurring Defects",
        detail:
          "Failed checklist items were rarely tracked through formal remediation deadlines.",
      },
    ],
    solution:
      "Created an offline-capable inspection platform with photo evidence, rule scoring, and instant PDF audits.",
    solutionFeatures: [
      {
        title: "Offline-First Mobile Inspections",
        detail:
          "Auditors complete rich checklists and capture photos without network access, syncing automatically when online.",
      },
      {
        title: "Dynamic Rule & Risk Scoring",
        detail:
          "Weighted criteria compute compliance scores immediately and flag critical SLA breaches.",
      },
      {
        title: "Corrective Action Workflows",
        detail:
          "Failed items trigger assigned remediation tickets with due dates and follow-up verification photos.",
      },
      {
        title: "One-Click PDF Audit Reports",
        detail:
          "Formatted executive summaries with evidence trails generate automatically upon audit submission.",
      },
    ],
    outcome:
      "Standardized field audits and real-time compliance visibility for operations leadership.",
    impactOutcomes: [
      {
        title: "Immediate Exception Awareness",
        detail:
          "Leadership sees critical non-compliance alerts as soon as field inspections sync.",
      },
      {
        title: "Consistent Multi-Site Standards",
        detail:
          "Unified digital templates ensure every branch is evaluated against identical operational criteria.",
      },
      {
        title: "Closed-Loop Issue Resolution",
        detail:
          "Tracked remediation tickets verify that flagged defects are resolved rather than forgotten.",
      },
    ],
    tags: ["React Native", "Node.js", "MongoDB"],
    imageSrc: "/images/portfolio-quikchek.jpg",
    imageAlt: "Quikchek field compliance engine preview",
  },
  {
    id: "prashno-uttor-edtech",
    title: "Prashno Uttor EdTech",
    subtitle: "Structured Exam Preparation Through an Integrated Digital Question Bank",
    categoryLabel: "EdTech & Learning",
    domain: "health-ed",
    summary: "Interactive Q&A learning workflows and real-time assessment scoring.",
    executiveSummary:
      "Board-exam candidates traditionally relied on bulky printed test-paper compilations that lacked topic organization, answer keys, or timed practice environments. 2S Global Technologies created Prashno Uttor as a responsive digital learning portal uniting chapter-wise question banks, verified MCQ explanations, and realistic mock exam simulations.",
    challenge:
      "Students and educators needed structured peer Q&A paired with fast formative assessment feedback.",
    problemPoints: [
      {
        title: "No Chapter-Level Organization",
        detail:
          "Printed test-paper books compiled mixed school papers without topic or syllabus categorization, making targeted revision difficult.",
      },
      {
        title: "Missing MCQ Answer Keys",
        detail:
          "Many physical question collections omitted verified answer keys, leaving learners unable to check mistakes independently.",
      },
      {
        title: "Lack of Timed Mock Simulations",
        detail:
          "Static book compilations offered no dedicated practice tests mirroring real exam patterns and time limits.",
      },
      {
        title: "Zero Search or Filtering",
        detail:
          "Students could not filter questions by difficulty, chapter, question format, or school archive.",
      },
    ],
    solution:
      "Engineered a responsive knowledge-sharing and adaptive quiz platform with instant analytics.",
    solutionFeatures: [
      {
        title: "Syllabus & Chapter Categorization",
        detail:
          "Every question is indexed by class, subject, chapter, and topic so learners can drill weak areas systematically.",
      },
      {
        title: "Verified MCQ Keys & Feedback",
        detail:
          "Instant answer verification and detailed explanations help students understand concepts right after each attempt.",
      },
      {
        title: "Timed Mock Exam Mode",
        detail:
          "Dedicated simulation tests replicate board-exam structure, pacing, and question mix to build exam readiness.",
      },
      {
        title: "Multi-Device Search & Access",
        detail:
          "Web-based filtering across desktop, tablet, and mobile lets students study and revise anytime without heavy books.",
      },
    ],
    outcome:
      "Higher learner engagement and clear topic-level mastery insights for instructors.",
    impactOutcomes: [
      {
        title: "Focused Revision Sessions",
        detail:
          "Chapter-wise filtering directs student practice toward high-priority syllabus topics instead of random browsing.",
      },
      {
        title: "Independent Self-Assessment",
        detail:
          "Built-in answer keys and instant scoring empower students to identify gaps and correct errors immediately.",
      },
      {
        title: "Stronger Exam Confidence",
        detail:
          "Realistic timed mock tests familiarize learners with exam pacing and reduce test-day anxiety.",
      },
    ],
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
    id: "custom-software-development",
    title: "Custom Software Development",
    category: "platforms",
    categoryLabel: "Platforms",
    icon: "terminal",
    description:
      "Full-stack web applications, resilient APIs, and distributed backend platforms built for high availability.",
  },
  {
    id: "ecommerce-application",
    title: "E-Commerce Application",
    category: "platforms",
    categoryLabel: "Platforms",
    icon: "shopping_bag",
    description:
      "Tailored online storefronts engineered for conversion, inventory sync, and seamless checkout.",
    image: "/images/service-ecommerce-poster.jpg",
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
    id: "dedicated-engineering-teams",
    title: "Dedicated Engineering Teams",
    category: "augmentation",
    categoryLabel: "Staffing",
    icon: "groups",
    description:
      "Vetted developers, solution architects, and QA specialists integrated smoothly into your sprint cadence.",
  },
  {
    id: "tailor-made-solutions",
    title: "Tailor-Made Enterprise Solutions",
    category: "platforms",
    categoryLabel: "Platforms",
    icon: "architecture",
    description:
      "Custom-built software applications designed around your exact operational workflows and compliance needs.",
  },
  {
    id: "cloud-devops-qa",
    title: "Cloud, DevOps & QA",
    category: "platforms",
    categoryLabel: "Platforms",
    icon: "verified_user",
    description:
      "Automated CI/CD delivery pipelines, resilient cloud architecture, and continuous quality assurance.",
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
  description: string;
  deliverable: string;
  imageSrc: string;
  imageAlt: string;
}

export const ABOUT_FOOTPRINT_MEDIA = {
  src: "/images/contact-map.jpg",
  alt: "2S Global Technologies global engineering presence",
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
  { value: "UK", label: "London Headquarters" },
  { value: "8", label: "Global Markets" },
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
  {
    step: "01",
    title: "Requirement Gathering",
    description:
      "Structured discovery workshops with business stakeholders to capture workflows, user roles, compliance constraints, and success metrics.",
    deliverable: "Scope & User Stories",
    imageSrc: "/images/sdlc-01-requirements.jpg",
    imageAlt: "Product managers and clients mapping software requirements on a studio whiteboard",
  },
  {
    step: "02",
    title: "Communication",
    description:
      "Establishing shared sprint rituals, direct Slack/Teams channels, and clear escalation paths across time zones before a single line of code is written.",
    deliverable: "Delivery Cadence",
    imageSrc: "/images/sdlc-02-communication.jpg",
    imageAlt: "Engineering lead running a distributed alignment meeting over video",
  },
  {
    step: "03",
    title: "Feasibility Study",
    description:
      "Evaluating technical viability, third-party API constraints, cloud infrastructure costs, and timeline risk to lock in an achievable roadmap.",
    deliverable: "Risk & Cost Matrix",
    imageSrc: "/images/sdlc-03-feasibility.jpg",
    imageAlt: "Solutions architect evaluating technical feasibility and cloud cost models",
  },
  {
    step: "04",
    title: "System Analysis",
    description:
      "Translating business rules into entity relationships, service boundaries, data contracts, and scalability targets for resilient execution.",
    deliverable: "Architecture Blueprint",
    imageSrc: "/images/hire-us-banner.jpg",
    imageAlt: "Senior engineers reviewing system architecture diagrams on ultrawide monitors",
  },
  {
    step: "05",
    title: "Software Design",
    description:
      "Crafting intuitive wireframes, reusable design tokens, responsive UI layouts, and API schemas validated with stakeholders early.",
    deliverable: "UI Prototypes & Specs",
    imageSrc: "/images/sdlc-05-design.jpg",
    imageAlt: "Product designer building software interface wireframes and component systems",
  },
  {
    step: "06",
    title: "Coding",
    description:
      "Clean, modular implementation across frontend, backend, and mobile layers using peer-reviewed pull requests and strict type safety.",
    deliverable: "Reviewed Codebase",
    imageSrc: "/images/hero-bg.jpg",
    imageAlt: "Full-stack engineers writing production software across dual monitors",
  },
  {
    step: "07",
    title: "Testing",
    description:
      "Automated unit, integration, and cross-device QA suites verify edge cases, performance budgets, and security posture before release.",
    deliverable: "QA Sign-Off & Reports",
    imageSrc: "/images/sdlc-07-testing.jpg",
    imageAlt: "QA engineer verifying automated test suites across desktop and mobile devices",
  },
  {
    step: "08",
    title: "Integration",
    description:
      "Connecting core modules, payment gateways, ERP ledgers, and AI workflows through resilient pipelines and staging verification.",
    deliverable: "Connected Staging Build",
    imageSrc: "/images/sdlc-08-integration.jpg",
    imageAlt: "Backend and DevOps engineers verifying API and microservice integrations",
  },
  {
    step: "09",
    title: "Implementation",
    description:
      "Zero-downtime cloud rollouts, automated CI/CD release gates, data migrations, and guided team onboarding for smooth production launch.",
    deliverable: "Production Go-Live",
    imageSrc: "/images/sdlc-09-implementation.jpg",
    imageAlt: "Release engineer checking green production deployment pipeline status",
  },
  {
    step: "10",
    title: "Operation & Maintenance",
    description:
      "Continuous uptime telemetry, proactive security patching, performance tuning, and iterative feature enhancements post-launch.",
    deliverable: "SLA & Continuous Care",
    imageSrc: "/images/hero-bento.jpg",
    imageAlt: "Live production uptime and performance analytics monitor",
  },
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

export type HireStackCategoryId = "frontend-mobile" | "backend-apis" | "data-enterprise";

export interface HireTechStackItem {
  id: string;
  name: string;
  category: HireStackCategoryId;
  categoryLabel: string;
  experience: string;
  codeLabel: string;
  codeColorClass: string;
  description: string;
}

export const HIRE_STACK_FILTERS: { id: "all" | HireStackCategoryId; label: string }[] = [
  { id: "all", label: "All (12)" },
  { id: "frontend-mobile", label: "Frontend & Mobile" },
  { id: "backend-apis", label: "Backend & APIs" },
  { id: "data-enterprise", label: "Data & Enterprise" },
];

export const HIRE_TECH_STACKS: HireTechStackItem[] = [
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend-mobile",
    categoryLabel: "Frontend & Web",
    experience: "11+ yrs",
    codeLabel: "JS",
    codeColorClass: "text-accent-cyan",
    description:
      "Dynamic, responsive web interfaces and modular single-page applications built for cross-browser reliability and long-term maintainability.",
  },
  {
    id: "kotlin-android",
    name: "Kotlin for Android",
    category: "frontend-mobile",
    categoryLabel: "Native Mobile",
    experience: "9+ yrs",
    codeLabel: "KT",
    codeColorClass: "text-semantic-success",
    description:
      "High-performance native Android applications engineered with clean architecture, faster release cycles, and dependable device compatibility.",
  },
  {
    id: "react-native",
    name: "React Native",
    category: "frontend-mobile",
    categoryLabel: "Cross-Platform",
    experience: "6+ yrs",
    codeLabel: "RN",
    codeColorClass: "text-accent-cyan",
    description:
      "Shared-codebase iOS and Android mobile apps delivering native-like responsiveness while accelerating multi-platform time to market.",
  },
  {
    id: "flutter",
    name: "Flutter",
    category: "frontend-mobile",
    categoryLabel: "Cross-Platform",
    experience: "6+ yrs",
    codeLabel: "FL",
    codeColorClass: "text-primary",
    description:
      "Visually consistent, fluid mobile experiences compiled from a unified UI codebase for rapid iteration across iOS and Android.",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend-mobile",
    categoryLabel: "Full-Stack Web",
    experience: "5+ yrs",
    codeLabel: "NEXT",
    codeColorClass: "text-ink",
    description:
      "Server-rendered, search-optimized React web applications with edge-ready routing, strong Core Web Vitals, and clean API integration.",
  },
  {
    id: "php",
    name: "PHP & Laravel",
    category: "backend-apis",
    categoryLabel: "Server-Side Web",
    experience: "15+ yrs",
    codeLabel: "PHP",
    codeColorClass: "text-accent-violet",
    description:
      "Secure, maintainable server-side web platforms and CMS backends powered by Laravel, CodeIgniter, and battle-tested enterprise patterns.",
  },
  {
    id: "express",
    name: "Express.js",
    category: "backend-apis",
    categoryLabel: "Backend APIs",
    experience: "8+ yrs",
    codeLabel: "EX",
    codeColorClass: "text-ink",
    description:
      "Lightweight, high-throughput REST APIs and middleware services tailored for modern web portals and mobile client backends.",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend-apis",
    categoryLabel: "Runtime & Microservices",
    experience: "8+ yrs",
    codeLabel: "NODE",
    codeColorClass: "text-semantic-success",
    description:
      "Event-driven, non-blocking backend architectures and real-time microservices engineered for concurrency, speed, and horizontal scale.",
  },
  {
    id: "java",
    name: "Java",
    category: "backend-apis",
    categoryLabel: "Enterprise Backend",
    experience: "15+ yrs",
    codeLabel: "JVM",
    codeColorClass: "text-accent-cyan",
    description:
      "Mission-critical enterprise services and resilient backend systems built with strict type safety, security, and multi-year stability.",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "data-enterprise",
    categoryLabel: "NoSQL Database",
    experience: "8+ yrs",
    codeLabel: "MDB",
    codeColorClass: "text-semantic-success",
    description:
      "Flexible document schemas, horizontal scaling, and high-throughput data modeling for real-time apps and evolving product payloads.",
  },
  {
    id: "sql-database",
    name: "SQL (MySQL & PostgreSQL)",
    category: "data-enterprise",
    categoryLabel: "Relational Data",
    experience: "15+ yrs",
    codeLabel: "SQL",
    codeColorClass: "text-primary",
    description:
      "Transactional integrity, query tuning, and disciplined relational schema design supporting high-volume enterprise workloads.",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    category: "data-enterprise",
    categoryLabel: "CRM & Automation",
    experience: "8+ yrs",
    codeLabel: "SF",
    codeColorClass: "text-accent-cyan",
    description:
      "Custom Salesforce CRM implementations, workflow automation, and third-party system integrations tailored to revenue operations.",
  },
];



export const HIRE_ENGAGEMENT_MODELS: PillarItem[] = [
  {
    title: "Embedded Specialist",
    description:
      "Add one or more senior engineers directly into your daily standups, Git workflows, and sprint rituals.",
  },
  {
    title: "Dedicated Product Squad",
    description:
      "Spin up a self-contained pod pairing full-stack developers, mobile specialists, and QA under one delivery lead.",
  },
  {
    title: "Flexible Retainer",
    description:
      "Scale engineering capacity up or down cleanly across product launches, legacy migrations, and ongoing feature velocity.",
  },
];

export const AI_PRODUCTS: AiProductItem[] = [
  {
    id: "chatgenius-ai",
    name: "ChatGenius AI",
    category: "AI Chatbot",
    description:
      "Smart website chatbot that answers customer questions, understands business information and generates leads 24/7.",
    icon: "hub",
    image: "/images/ai-chatgenius-poster.jpg",
  },
  {
    id: "voicepilot-ai",
    name: "VoicePilot AI",
    category: "Voice AI Agent",
    description:
      "AI-powered calling assistant that makes and receives phone calls, speaks naturally and handles customer conversations.",
    icon: "campaign",
    image: "/images/ai-voicepilot-poster.jpg",
  },
  {
    id: "whatsflow-ai",
    name: "WhatsFlow AI",
    category: "Conversational AI",
    description:
      "WhatsApp-based AI assistant for customer support, automated responses, lead qualification and appointment bookings.",
    icon: "groups",
    image: "/images/ai-whatsflow-poster.jpg",
  },
  {
    id: "bookmate-ai",
    name: "BookMate AI",
    category: "AI Booking Assistant",
    description:
      "Conversational booking assistant that schedules appointments, checks availability, sends reminders and manages cancellations.",
    icon: "check_circle",
    image: "/images/ai-bookmate-poster.jpg",
  },
  {
    id: "callreach-ai",
    name: "CallReach AI",
    category: "Outbound Voice AI",
    description:
      "Automates outbound calling campaigns for lead generation, customer follow-ups, surveys and appointment confirmations.",
    icon: "terminal",
    image: "/images/ai-callreach-poster.jpg",
  },
  {
    id: "meetscribe-ai",
    name: "MeetScribe AI",
    category: "Speech AI + NLP",
    description:
      "Converts voice conversations and meetings into transcripts, summaries, action items and searchable records.",
    icon: "layers",
    image: "/images/ai-meetscribe-poster.jpg",
  },
  {
    id: "shopassist-ai",
    name: "ShopAssist AI",
    category: "AI Shopping Assistant",
    description:
      "Conversational shopping assistant that recommends products, answers product questions and helps customers complete purchases.",
    icon: "shopping_bag",
    image: "/images/ai-shopassist-poster.jpg",
  },
  {
    id: "linguabot-ai",
    name: "LinguaBot AI",
    category: "Multilingual AI",
    description:
      "Multilingual chatbot and voice assistant that communicates with customers in different languages.",
    icon: "language",
    image: "/images/ai-linguabot-poster.jpg",
  },
  {
    id: "estatebot-ai",
    name: "EstateBot AI",
    category: "Real Estate AI",
    description:
      "AI property assistant that answers listing inquiries, qualifies buyers, collects requirements and schedules property viewings.",
    icon: "location_on",
    image: "/images/ai-estatebot-poster.jpg",
  },
  {
    id: "leadgenie-ai",
    name: "LeadGenie AI",
    category: "AI Lead Assistant",
    description:
      "Engages website visitors, asks qualifying questions, scores prospects and automatically transfers qualified leads to sales teams.",
    icon: "auto_awesome",
    image: "/images/ai-leadgenie-poster.jpg",
  },
  {
    id: "reception-ai",
    name: "ReceptionAI",
    category: "AI Receptionist",
    description:
      "Virtual receptionist that answers incoming calls, handles FAQs, routes calls and captures messages when staff are unavailable.",
    icon: "support_agent",
    image: "/images/ai-receptionai-poster.jpg",
  },
  {
    id: "callinsight-ai",
    name: "CallInsight AI",
    category: "Speech Analytics AI",
    description:
      "Analyzes recorded calls, identifies customer sentiment, extracts important information and generates call quality reports.",
    icon: "neurology",
    image: "/images/ai-callinsight-poster.jpg",
  },
];
