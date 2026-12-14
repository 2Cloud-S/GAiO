export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  body: string[];
};

export type SampleProof = {
  company: string;
  query: string;
  source: string;
  note: string;
  sample: true;
};

export const blogListingHref = "/blog";

export function blogHref(slug: string) {
  return `/blog/${slug}`;
}

export type MegaNavItem = {
  href: string;
  title: string;
  description: string;
  icon: "map" | "file-text" | "shield" | "radar" | "clipboard" | "search" | "layout" | "badge-check" | "check-circle" | "activity" | "globe" | "book-open" | "wrench" | "phone" | "users" | "git-branch";
};

/** Primary footer Explore links (Proof stays live at /proof but is not featured in chrome). */
export const footerExploreLinks = [
  { href: "/services", label: "Solutions" },
  { href: "/methodology", label: "Engine" },
  { href: "/pricing", label: "Pricing" },
  { href: blogListingHref, label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/changelog", label: "Changelog" },
] as const;

export const solutionsMegaItems: MegaNavItem[] = [
  {
    href: "/services#geo-foundation",
    title: "GEO foundation",
    description: "Map entities, offers, and how systems currently understand your business.",
    icon: "map",
  },
  {
    href: "/services#answer-ready-content",
    title: "Answer-ready content",
    description: "Restructure priority pages so claims and evidence are citation-ready.",
    icon: "file-text",
  },
  {
    href: "/services#authority-signals",
    title: "Authority signals",
    description: "Strengthen corroboration so key facts are easier to verify.",
    icon: "shield",
  },
  {
    href: "/services#presence-monitoring",
    title: "Presence monitoring",
    description: "Define prompts and evidence patterns, then review visibility over time.",
    icon: "radar",
  },
];

export const engineMegaItems: MegaNavItem[] = [
  {
    href: "/methodology#discovery",
    title: "Discovery",
    description: "Find the questions, entities, and competitor narratives in your category.",
    icon: "search",
  },
  {
    href: "/methodology#architecture",
    title: "Architecture",
    description: "Make core pages easier to interpret, connect, and corroborate.",
    icon: "layout",
  },
  {
    href: "/methodology#authority",
    title: "Authority",
    description: "Build supporting evidence around the expertise you want surfaced.",
    icon: "badge-check",
  },
  {
    href: "/methodology#validation",
    title: "Validation",
    description: "Test priority answers and inspect the source patterns behind them.",
    icon: "check-circle",
  },
  {
    href: "/methodology#monitoring",
    title: "Monitoring",
    description: "Keep a focused view of change, opportunity, and next actions.",
    icon: "activity",
  },
  {
    href: "/#engine-landscape",
    title: "Engine landscape",
    description: "Organise work across the answer surfaces your audience actually uses.",
    icon: "globe",
  },
];

export const resourcesMegaItems: MegaNavItem[] = [
  {
    href: blogListingHref,
    title: "Blog",
    description: "Insights on GEO, citation-ready content, and AI search visibility.",
    icon: "book-open",
  },
  {
    href: "/assessment",
    title: "Assessment demo",
    description: "Preview the three questions we use to frame a focused GEO roadmap.",
    icon: "wrench",
  },
];

export const companyMegaItems: MegaNavItem[] = [
  {
    href: "/book",
    title: "Contact us",
    description: "Book a strategy call with the GAiO Engine team.",
    icon: "phone",
  },
  {
    href: "/about",
    title: "About",
    description: "Agency overview and the people behind the practice.",
    icon: "users",
  },
  {
    href: "/changelog",
    title: "Changelog",
    description: "What shipped recently on the site and product surface.",
    icon: "git-branch",
  },
];

export type ChangelogEntry = {
  date: string;
  title: string;
  body: string;
};

/** Honest site/product changelog starter — expand as releases land. */
export const changelogEntries: ChangelogEntry[] = [
  {
    date: "2026-08-21",
    title: "Navigation rebuilt around Solutions, Engine, and Resources",
    body: "Primary chrome now uses mega-menus for solutions and the five-stage GEO operating system, with Company links nested under Resources. Pricing and Changelog routes added.",
  },
  {
    date: "2026-08",
    title: "Proof surfaces and AI Overview citations",
    body: "Evidence pages and homepage proof sections highlight approved Google AI Overview citations without vanity guarantees.",
  },
  {
    date: "2026-07",
    title: "Blog, booking, and readiness assessment live",
    body: "Editorial insights, Cal-powered strategy booking, and a three-step GEO readiness assessment demo shipped as primary conversion paths.",
  },
];

export const engines = [
  "Google AI Overviews",
  "ChatGPT",
  "Perplexity",
  "Gemini",
  "Claude",
  "Copilot",
  "Brave Search",
  "You.com",
];

export const services = [
  {
    number: "01",
    title: "GEO foundation",
    copy: "We map how your business, entities, offers, and expertise are currently understood by search and generative systems.",
    tags: ["Entity clarity", "Technical baseline", "Opportunity map"],
  },
  {
    number: "02",
    title: "Answer-ready content",
    copy: "We restructure priority pages so their claims, evidence, and context can be confidently interpreted and cited.",
    tags: ["Information architecture", "Source strength", "Editorial systems"],
  },
  {
    number: "03",
    title: "Authority signals",
    copy: "We strengthen the corroboration around your brand so important facts are easier to verify across the open web.",
    tags: ["Digital PR", "Structured data", "Knowledge consistency"],
  },
  {
    number: "04",
    title: "Presence monitoring",
    copy: "We define the prompts, topics, and evidence patterns that matter—then review visibility as AI search changes.",
    tags: ["Prompt sets", "Citation review", "Iteration roadmap"],
  },
];

export const methodSteps = [
  { index: "01", title: "Discovery", detail: "Find the questions, entities, and competitor narratives shaping your category." },
  { index: "02", title: "Architecture", detail: "Make core pages easier to interpret, connect, and corroborate." },
  { index: "03", title: "Authority", detail: "Build supporting evidence around the expertise you want surfaced." },
  { index: "04", title: "Validation", detail: "Test priority answers and inspect the source patterns behind them." },
  { index: "05", title: "Monitoring", detail: "Keep a focused view of change, opportunity, and next actions." },
];

export const proofs: SampleProof[] = [
  {
    company: "Northline Analytics",
    query: "How do retail teams forecast seasonal demand?",
    source: "A practical seasonal-forecasting guide",
    note: "Illustrative query-to-source scenario. Replace with approved client evidence before launch.",
    sample: true,
  },
  {
    company: "Morrow Health",
    query: "What should a workplace wellbeing program include?",
    source: "An evidence-led implementation checklist",
    note: "Illustrative query-to-source scenario. Replace with approved client evidence before launch.",
    sample: true,
  },
  {
    company: "Fold Studio",
    query: "How do product teams validate positioning?",
    source: "A research synthesis for launch teams",
    note: "Illustrative query-to-source scenario. Replace with approved client evidence before launch.",
    sample: true,
  },
];

/**
 * Illustrative engagement shapes — problem, action, and deliverable.
 * Deliberately anonymised: names, titles, and quotations are reserved for
 * approved testimonials so nothing here reads as a real endorsement.
 */
export type ExampleEngagement = {
  sector: string;
  problem: string;
  action: string;
  deliverable: string;
};

export const exampleEngagements: ExampleEngagement[] = [
  {
    sector: "B2B analytics platform",
    problem: "Rarely surfaced when buyers asked AI tools for mid-market analytics options.",
    action: "Rebuilt methodology and comparison pages so each claim carried citeable evidence.",
    deliverable: "A staged roadmap linking content decisions to a tracked set of AI queries.",
  },
  {
    sector: "Workplace wellbeing provider",
    problem: "A broad, unfocused brief with no clear way to measure AI-search presence.",
    action: "Defined priority questions, source patterns, and an evidence inventory to strengthen.",
    deliverable: "A shared plan content and product teams could both execute against.",
  },
  {
    sector: "Professional services firm",
    problem: "Genuine expertise was hard for systems to attribute and corroborate.",
    action: "Clarified entities, credentials, and the proof behind the firm's core claims.",
    deliverable: "A map of where expertise was clear—and where it needed better evidence.",
  },
];

export type TeamMember = {
  initials: string;
  name: string;
  role: string;
  specialty: string;
  about: string;
  avatarTone: "ink" | "graphite" | "rule";
  email: string;
  imageSrc?: string;
  /** CSS object-position so each photo frames the face correctly */
  imagePosition?: string;
};

export const team: TeamMember[] = [
  {
    initials: "AK",
    name: "Afnan K.",
    role: "Certified AI Specialist",
    specialty: "AI systems & generative optimization",
    about: "Certified AI Specialist focused on practical generative search and answer-engine strategy.",
    avatarTone: "ink",
    email: "inbox.afnankhan@gmail.com",
    imageSrc: "/team/afnan-k.png",
    /* Near-square source; head sits at the top edge — keep crown in frame */
    imagePosition: "center 12%",
  },
  {
    initials: "WK",
    name: "Waqas K.",
    role: "Certified Senior Developer",
    specialty: "Engineering & technical delivery",
    about: "Certified Senior Developer building reliable technical foundations for discoverability and product delivery.",
    avatarTone: "graphite",
    email: "waqasgfx123@gmail.com",
    imageSrc: "/team/waqas-k.png",
    /* Tall portrait — eyes ~1/3 down; works for full card + circle */
    imagePosition: "center 18%",
  },
];

export const faqs = [
  ["Is GEO the same as SEO?", "No. GEO builds on search fundamentals but focuses on whether systems can interpret, verify, and include your expertise in generated answers."],
  ["Can you guarantee an AI result?", "No responsible agency can guarantee a third-party system's output. We build and measure the conditions that improve discoverability and citation readiness."],
  ["Do we need to understand AI search before starting?", "No. The assessment and methodology are designed for teams beginning from zero, with clear priorities and plain-language reporting."],
  ["What does reporting look like?", "We align reporting to agreed topics, prompts, source coverage, and implementation progress—not vanity metrics or unverified claims."],
];

export const articles: Article[] = [
  {
    slug: "from-keywords-to-knowledge",
    title: "From keywords to knowledge: a practical GEO shift",
    excerpt: "A clear way to move from isolated keyword targeting to evidence-rich, answer-ready content systems.",
    category: "Strategy",
    readTime: "6 min read",
    date: "Sample insight",
    body: [
      "Generative search asks a different question of your content: can a system understand the claim, see the supporting evidence, and connect it to a real-world entity?",
      "The answer is not to publish more generic AI content. It is to identify the topics where your expertise is uniquely useful, then make the logic, sources, and ownership around that expertise easier to inspect.",
      "A useful GEO program creates a narrower, more accountable content system: priority questions, specific sources, clear entities, and a review rhythm that can adapt as the engines change.",
    ],
  },
  {
    slug: "citation-ready-content",
    title: "What makes a page citation-ready?",
    excerpt: "The structural and editorial choices that help a useful page hold up when a system needs to synthesize an answer.",
    category: "Editorial systems",
    readTime: "5 min read",
    date: "Sample insight",
    body: [
      "Citation-ready content is not a formatting trick. It combines a direct answer, transparent reasoning, genuinely useful source material, and context about who is making the claim.",
      "The best pages make it easy to separate what is known, what is recommended, and what depends on the reader's situation. That clarity helps people and systems alike.",
      "The goal is not to manufacture certainty. It is to make responsible expertise legible.",
    ],
  },
  {
    slug: "measuring-ai-presence",
    title: "Measuring AI presence without chasing vanity metrics",
    excerpt: "How to define a focused visibility review around real questions, evidence patterns, and implementation progress.",
    category: "Measurement",
    readTime: "4 min read",
    date: "Sample insight",
    body: [
      "The most useful GEO measurement starts with the decisions your audience needs to make—not a broad list of prompts that look impressive in a report.",
      "Choose a small, meaningful query set. Record the answer patterns, relevant sources, and the ways your own evidence appears or fails to appear.",
      "This creates a feedback loop for better content and stronger proof rather than a promise of permanent rank positions.",
    ],
  },
];

export const bookingSlots = ["09:30", "11:00", "14:00", "15:30"];

/** Real Google AI Overview citations — approved evidence, not illustrative samples. */
export type AiOverviewProofItem = {
  id: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  /** CSS object-position so cover framing keeps the citation in view. */
  imageObjectPosition?: string;
  /** Blog post slug when the cited article exists; omit to link to the blog listing. */
  querySlug?: string;
  queryLabel: string;
  sourceName: string;
  engine: string;
  /** Short alt fragment describing what the screenshot shows. */
  imageAltTopic: string;
  featuredTitle: string;
  evidenceTitle: string;
  lede: string;
};

export const aiOverviewProofs: readonly AiOverviewProofItem[] = [
  {
    id: "ai-search-traffic-citations",
    imageSrc: "/gallery/google-ai-overview-gaio-citation.png",
    imageWidth: 924,
    imageHeight: 734,
    imageObjectPosition: "top center",
    querySlug: "the-2026-state-of-ai-search-traffic-citations-and-discovery",
    queryLabel: "2026 state of AI search traffic, citations & discovery",
    sourceName: "GaioEngine",
    engine: "Google AI Overview",
    imageAltTopic: "AI search traffic, citations, and discovery",
    featuredTitle: "GaioEngine cited as a source in Google AI Overview.",
    evidenceTitle: "Observed citation in Google AI Overview.",
    lede:
      "For a query on AI search traffic and citations, Google's AI Overview referenced GaioEngine as a source. One observed instance—not a promise of permanent visibility.",
  },
  {
    id: "seo-geo-questions-2026",
    imageSrc: "/gallery/google-ai-overview-gaio-citation-seo-geo-questions.png",
    imageWidth: 1024,
    imageHeight: 469,
    /* Keep AI Overview body + gaioengine.com citation in the shared 924/734 cover frame. */
    imageObjectPosition: "48% center",
    querySlug: "seo-vs-geo-ai-search-questions-2026",
    queryLabel: "Can AI find your website? SEO & GEO questions for 2026",
    sourceName: "GaioEngine",
    engine: "Google AI Overview",
    imageAltTopic: "SEO and GEO questions for 2026",
    featuredTitle: "GaioEngine cited among AI Overview source cards.",
    evidenceTitle: "Observed citation in Google AI Overview.",
    lede:
      "For a query on SEO and GEO questions for 2026, Google's AI Overview listed GaioEngine among its source cards. One observed instance—not a promise of permanent visibility.",
  },
  {
    id: "stale-content-ai-search-refresh",
    imageSrc: "/gallery/google-ai-overview-gaio-citation-stale-content.png",
    imageWidth: 961,
    imageHeight: 845,
    /* Keep AI Overview body + gaioengine.com citation card in the shared 924/734 cover frame. */
    imageObjectPosition: "top center",
    querySlug: "stale-content-ai-search-refresh-rules",
    queryLabel: "Is Your Content Stale? 6 AI Search Refresh Rules",
    sourceName: "GaioEngine",
    engine: "Google AI Overview",
    imageAltTopic: "stale content and AI search refresh rules",
    featuredTitle: "GaioEngine cited for stale-content refresh guidance.",
    evidenceTitle: "Observed citation in Google AI Overview.",
    lede:
      "For a query on AI search refresh rules for stale content, Google's AI Overview referenced GaioEngine as a source. One observed instance—not a promise of permanent visibility.",
  },
] as const;

/** First proof — kept for any single-item consumers. */
export const aiOverviewProof = aiOverviewProofs[0];
