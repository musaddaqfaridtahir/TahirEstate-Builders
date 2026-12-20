export type CurrencyCode = "PKR" | "USD" | "GBP" | "AED";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  flag: string;
  /** Indicative exchange rate: PKR per 1 unit of foreign currency */
  ratePerUnit: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  PKR: { code: "PKR", symbol: "PKR", label: "Pakistani Rupee", flag: "🇵🇰", ratePerUnit: 1 },
  USD: { code: "USD", symbol: "$", label: "US Dollar", flag: "🇺🇸", ratePerUnit: 278.5 },
  GBP: { code: "GBP", symbol: "£", label: "British Pound", flag: "🇬🇧", ratePerUnit: 355.0 },
  AED: { code: "AED", symbol: "AED", label: "UAE Dirham", flag: "🇦🇪", ratePerUnit: 75.8 },
};

export function formatMoney(pkrAmount: number, currency: CurrencyCode): string {
  if (currency === "PKR") {
    return `PKR ${pkrAmount.toLocaleString("en-PK")}`;
  }
  const cfg = CURRENCIES[currency];
  const converted = Math.round(pkrAmount / cfg.ratePerUnit);
  if (currency === "AED") {
    return `AED ${converted.toLocaleString("en-US")}`;
  }
  return `${cfg.symbol}${converted.toLocaleString("en-US")}`;
}

export function formatCompactPKR(pkrAmount: number): string {
  if (pkrAmount >= 10_000_000) {
    const crore = pkrAmount / 10_000_000;
    return `${crore.toFixed(2).replace(/\.00$/, "")} Crore`;
  }
  const lac = pkrAmount / 100_000;
  return `${lac.toFixed(2).replace(/\.00$/, "")} Lac`;
}

export const SITE_CONFIG = {
  brandName: "Tahir Brothers Estate & Builders",
  brandShort: "Tahir Brothers",
  tagline: "Union Town Lahore — Exclusive Sales & Construction Advisory",
  domainUrl: "https://tahirbrothersestate.pk",
  mdName: "Hafiz Ahmad Raza",
  mdTitle: "Managing Director",
  phoneRaw: "+923001393020",
  phoneDisplay: "+92 300 1393020",
  whatsappNumber: "923001393020",
  officeAddressShort: "Union Town, Main Abdul Sattar Edhi Road & Pine Avenue, Lahore",
  officeAddressDetail:
    "Union Town Lahore (Main Abdul Sattar Edhi Road & 150-ft Pine Avenue Corridor), Lahore, Pakistan",
  officeHours: "10:00 AM – 09:00 PM (7 Days a Week)",
  ldaVerificationUrl: "https://lda.gop.pk/approved-schemes",
  ldaVerificationNote:
    "LDA Approved Revised Layout — 1,532.3 Kanal, Mouza Khamba, Blocks A–G",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3403.9342980626784!2d74.24676127560852!3d31.443475674249353!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzHCsDI2JzM2LjUiTiA3NMKwMTQnNTcuNiJF!5e0!3m2!1sen!2s!4v1797757284234!5m2!1sen!2s",
  googleMapsDirectUrl:
    "https://www.google.com/maps/search/?api=1&query=31.443475674249353,74.24676127560852",
  /** Set certificateImageUrl once official Union Developers certificate is received */
  certificateReady: false,
  certificateImageUrl: "",
  /** Populate social URLs once accounts are ready */
  socials: {
    facebook: "",
    instagram: "",
    youtube: "",
    tiktok: "",
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type PlotCategory =
  | "Residential"
  | "Commercial Block"
  | "Union Downtown";

export interface UnionTownPlot {
  id: string;
  title: string;
  size: string;
  subLocation: string;
  category: PlotCategory;
  planDuration: string;
  downPayment: number;
  quarterlyCount: number;
  quarterlyAmount: number;
  yearlyCount: number;
  yearlyAmount: number;
  totalPrice: number;
  badge: string;
  featured?: boolean;
  highlights: string[];
}

export const UNION_TOWN_PLOTS: UnionTownPlot[] = [
  // RESIDENTIAL (2-Year Plan — 6 Quarterly + 2 Yearly) — VERIFIED EXACT FIGURES
  {
    id: "res-3m",
    title: "3 Marla Residential Plot",
    size: "3 Marla",
    subLocation: "Blocks A – F • Union Town Lahore",
    category: "Residential",
    planDuration: "2-Year Plan",
    downPayment: 2_795_000,
    quarterlyCount: 6,
    quarterlyAmount: 400_000,
    yearlyCount: 2,
    yearlyAmount: 1_650_000,
    totalPrice: 8_495_000,
    badge: "Entry Urban Investment",
    highlights: [
      "LDA-approved prime residential cutting",
      "Ideal for modern rental & family living",
      "Direct access to Abdul Sattar Edhi Road",
    ],
  },
  {
    id: "res-5m",
    title: "5 Marla Residential Plot",
    size: "5 Marla",
    subLocation: "Blocks A – F • Union Town Lahore",
    category: "Residential",
    planDuration: "2-Year Plan",
    downPayment: 3_995_000,
    quarterlyCount: 6,
    quarterlyAmount: 650_000,
    yearlyCount: 2,
    yearlyAmount: 2_300_000,
    totalPrice: 12_495_000,
    badge: "Most In-Demand",
    featured: true,
    highlights: [
      "Highest resale liquidity in Union Town",
      "Steps from mosques, parks & 150-ft Pine Avenue",
      "Fast-track development across Blocks A–F",
    ],
  },
  {
    id: "res-10m",
    title: "10 Marla Residential Plot",
    size: "10 Marla",
    subLocation: "Prime Family Sectors (Blocks A – F)",
    category: "Residential",
    planDuration: "2-Year Plan",
    downPayment: 8_495_000,
    quarterlyCount: 6,
    quarterlyAmount: 1_200_000,
    yearlyCount: 2,
    yearlyAmount: 5_150_000,
    totalPrice: 25_995_000,
    badge: "Executive Living",
    highlights: [
      "Spacious boulevards & underground utilities",
      "Touching Wapda Town Ph-II & Eden Palace",
      "High capital appreciation potential",
    ],
  },
  {
    id: "res-1k",
    title: "1 Kanal Luxury Residential Plot",
    size: "1 Kanal",
    subLocation: "Signature Estate Enclave • Union Town",
    category: "Residential",
    planDuration: "2-Year Plan",
    downPayment: 15_495_000,
    quarterlyCount: 6,
    quarterlyAmount: 2_600_000,
    yearlyCount: 2,
    yearlyAmount: 7_950_000,
    totalPrice: 46_995_000,
    badge: "Signature Estate",
    highlights: [
      "Ultra-limited 1 Kanal residential inventory",
      "Prestige address in central urban Lahore",
      "6 mins from Johar Town & Emporium Mall",
    ],
  },

  // COMMERCIAL — OVERSEAS & C BLOCK (2-Year Plan — 8 Quarterly + 2 Yearly)
  {
    id: "comm-266-overseas",
    title: "2.66 Marla Commercial (Overseas Block)",
    size: "2.66 Marla",
    subLocation: "Overseas Block Commercial • Union Town",
    category: "Commercial Block",
    planDuration: "2-Year Plan (8 Quarterly)",
    downPayment: 6_295_000,
    quarterlyCount: 8,
    quarterlyAmount: 1_550_000,
    yearlyCount: 2,
    yearlyAmount: 3_150_000,
    totalPrice: 24_995_000,
    badge: "Overseas Investor Pick",
    featured: true,
    highlights: [
      "Dedicated Overseas Block commercial hub",
      "8 convenient quarterly installments",
      "Strong future rental yield & brand frontage",
    ],
  },
  {
    id: "comm-266-cblock",
    title: "2.66 Marla Commercial (C Block)",
    size: "2.66 Marla",
    subLocation: "C Block Main Commercial • Union Town",
    category: "Commercial Block",
    planDuration: "2-Year Plan (8 Quarterly)",
    downPayment: 8_295_000,
    quarterlyCount: 8,
    quarterlyAmount: 1_550_000,
    yearlyCount: 2,
    yearlyAmount: 3_150_000,
    totalPrice: 26_995_000,
    badge: "High Footfall Zone",
    highlights: [
      "Active carpeting & infrastructure in C Block",
      "Direct access to main arterial boulevard",
      "Ideal for retail outlets, banks & cafes",
    ],
  },

  // COMMERCIAL — UNION DOWNTOWN / MAIN ROADS (2-Year Plan — 6 Quarterly + 2 Yearly)
  {
    id: "comm-4m",
    title: "4 Marla Commercial Plot",
    size: "4 Marla",
    subLocation: "Union Downtown Commercial Zone",
    category: "Union Downtown",
    planDuration: "2-Year Plan",
    downPayment: 13_495_000,
    quarterlyCount: 6,
    quarterlyAmount: 2_600_000,
    yearlyCount: 2,
    yearlyAmount: 7_950_000,
    totalPrice: 44_995_000,
    badge: "Downtown Commercial",
    highlights: [
      "Multi-story commercial plaza approval",
      "Located in Union Downtown business district",
      "Strong rental income + capital growth",
    ],
  },
  {
    id: "comm-6m",
    title: "6 Marla Commercial Plot",
    size: "6 Marla",
    subLocation: "Union Downtown Commercial Zone",
    category: "Union Downtown",
    planDuration: "2-Year Plan",
    downPayment: 16_495_000,
    quarterlyCount: 6,
    quarterlyAmount: 3_750_000,
    yearlyCount: 2,
    yearlyAmount: 10_250_000,
    totalPrice: 59_495_000,
    badge: "Corporate Plaza",
    highlights: [
      "Ideal footprint for flagship showrooms & offices",
      "Dedicated parking & wide boulevard frontage",
      "High-net-worth commercial corridor",
    ],
  },
  {
    id: "comm-8m-edhi-back",
    title: "8 Marla Commercial (Back of Edhi Rd)",
    size: "8 Marla",
    subLocation: "Back of Main Abdul Sattar Edhi Road",
    category: "Union Downtown",
    planDuration: "2-Year Plan",
    downPayment: 19_995_000,
    quarterlyCount: 6,
    quarterlyAmount: 5_000_000,
    yearlyCount: 2,
    yearlyAmount: 15_000_000,
    totalPrice: 79_995_000,
    badge: "Value Commercial",
    highlights: [
      "Smart entry into 8 Marla commercial tier",
      "Adjacent to Abdul Sattar Edhi Road frontage",
      "Ideal for mixed-use offices & apartments",
    ],
  },
  {
    id: "comm-8m-edhi-front",
    title: "8 Marla Commercial (Front of Edhi Rd)",
    size: "8 Marla",
    subLocation: "Direct Main Abdul Sattar Edhi Road Frontage",
    category: "Union Downtown",
    planDuration: "2-Year Plan",
    downPayment: 29_995_000,
    quarterlyCount: 6,
    quarterlyAmount: 7_500_000,
    yearlyCount: 2,
    yearlyAmount: 22_500_000,
    totalPrice: 119_995_000,
    badge: "Main Boulevard Front",
    featured: true,
    highlights: [
      "Unmatched daily visibility on Abdul Sattar Edhi Rd",
      "High-rise commercial & corporate tower potential",
      "Minutes from Kadir Topbas Chowk & Raiwind Rd",
    ],
  },
  {
    id: "comm-8m-pine",
    title: "8 Marla Commercial (Pine Avenue)",
    size: "8 Marla",
    subLocation: "150-ft Main Pine Avenue Frontage",
    category: "Union Downtown",
    planDuration: "2-Year Plan",
    downPayment: 49_500_000,
    quarterlyCount: 6,
    quarterlyAmount: 9_000_000,
    yearlyCount: 2,
    yearlyAmount: 35_747_500,
    totalPrice: 174_995_000,
    badge: "Pine Avenue Flagship",
    highlights: [
      "Directly facing Lahore's 150-ft Pine Avenue",
      "Trophy commercial asset for national brands",
      "Surrounded by Lake City, Valencia & Wapda Town",
    ],
  },
  {
    id: "comm-10m-edhi",
    title: "10 Marla Commercial (Abdul Sattar Edhi Rd)",
    size: "10 Marla",
    subLocation: "Main Abdul Sattar Edhi Road Corridor",
    category: "Union Downtown",
    planDuration: "2-Year Plan",
    downPayment: 49_500_000,
    quarterlyCount: 6,
    quarterlyAmount: 9_000_000,
    yearlyCount: 2,
    yearlyAmount: 40_747_500,
    totalPrice: 184_995_000,
    badge: "Landmark Commercial",
    highlights: [
      "Massive 10 Marla corner/main-road tower plot",
      "Premier corporate headquarters opportunity",
      "LDA-approved commercial land title",
    ],
  },
  {
    id: "comm-10m-pine",
    title: "10 Marla Commercial (Pine Avenue)",
    size: "10 Marla",
    subLocation: "150-ft Main Pine Avenue • Trophy Frontage",
    category: "Union Downtown",
    planDuration: "2-Year Plan",
    downPayment: 52_500_000,
    quarterlyCount: 6,
    quarterlyAmount: 10_000_000,
    yearlyCount: 2,
    yearlyAmount: 51_247_500,
    totalPrice: 214_995_000,
    badge: "Crown Jewel",
    highlights: [
      "Highest-tier trophy plot on Pine Avenue",
      "2.5 km commercial spine linking Edhi Rd & Kadir Topbas",
      "Institutional-grade commercial investment",
    ],
  },
];

export type ZoneCategory = "residential" | "commercial";

export interface BlockStatus {
  id: string;
  name: string;
  shortLabel: string;
  zoneType: ZoneCategory;
  status: string;
  progress: number;
  availableSizes: string;
  highlight: string;
  details: string[];
}

export const UNION_TOWN_BLOCKS: BlockStatus[] = [
  {
    id: "block-a",
    name: "Block A",
    shortLabel: "Block A",
    zoneType: "residential",
    status: "Rapid Infrastructure & Customer Support Center",
    progress: 82,
    availableSizes: "3, 5, 10 Marla Residential",
    highlight: "Direct access from Main Entrance Kadir Topbas Chowk & Pine Avenue",
    details: [
      "Road network cutting, sewerage & underground infrastructure underway",
      "Grand Customer Support Center grey structure completed",
      "Immediate proximity to main boulevard commercial zone",
    ],
  },
  {
    id: "block-b",
    name: "Block B",
    shortLabel: "Block B",
    zoneType: "residential",
    status: "Operational Site Office & Corporate HQ",
    progress: 90,
    availableSizes: "5, 10 Marla & 1 Kanal Residential",
    highlight: "Active Site Office, green lawns & Union Town Corporate Office",
    details: [
      "Union Town Site Office fully operational with manicured lawns",
      "Union Town Corporate Office in final completion phase",
      "Paved internal access roads & street lighting installed",
    ],
  },
  {
    id: "block-c",
    name: "Block C",
    shortLabel: "Block C",
    zoneType: "residential",
    status: "Road Carpeting & 2.66M Commercial Hub",
    progress: 78,
    availableSizes: "3, 5, 10 Marla Res & 2.66M Comm",
    highlight: "Heavy machinery active on main roads & C-Block Commercial",
    details: [
      "Road leveling, base compaction & asphalt carpeting in progress",
      "Dedicated C-Block Mosque, Community Park & 2.66 Marla Commercial",
      "Directly linked to Abdul Sattar Edhi Road entrance",
    ],
  },
  {
    id: "block-d",
    name: "Block D",
    shortLabel: "Block D",
    zoneType: "residential",
    status: "Vertical Commercial Construction Active",
    progress: 76,
    availableSizes: "5, 10 Marla Res & Boulevard Plazas",
    highlight: "Multi-story commercial grey structures already rising on ground",
    details: [
      "Multi-story commercial plazas actively under vertical construction",
      "Direct frontage along Main Boulevard & Clock Tower axis",
      "High-demand residential & mixed-use corridor adjacent to Wapda Town Ph-II",
    ],
  },
  {
    id: "block-e",
    name: "Block E",
    shortLabel: "Block E",
    zoneType: "residential",
    status: "Community Park Inaugurated & Operational",
    progress: 92,
    availableSizes: "5, 10 Marla & 1 Kanal Residential",
    highlight: "Lush E-Block Community Park already inaugurated & landscaped",
    details: [
      "E-Block Community Park inaugurated (walking tracks, greenery & seating)",
      "Illuminated night boulevard & fully operational street lights",
      "Dedicated E-Block Mosque & prime park-facing residential plots",
    ],
  },
  {
    id: "block-f",
    name: "Block F",
    shortLabel: "Block F",
    zoneType: "residential",
    status: "Central Residential Expansion & Street Grading",
    progress: 72,
    availableSizes: "3, 5 & 10 Marla Residential",
    highlight: "Centrally positioned between Block C, Block E & Eden Palace Villas",
    details: [
      "Plot demarcation, street grading & sewerage trunk laying active",
      "Walking distance to C-Block Mosque, E-Block Community Park & Commercial Spine",
      "High-appreciation central residential enclave surrounded by mature sectors",
    ],
  },
  {
    id: "overseas",
    name: "Overseas Block",
    shortLabel: "Overseas",
    zoneType: "residential",
    status: "Exclusive Overseas Enclave & 2.66M Commercial",
    progress: 74,
    availableSizes: "5, 10 Marla Res & 2.66M Commercial",
    highlight: "Tailored for Overseas Pakistanis in UK, UAE, USA, KSA & Europe",
    details: [
      "Dedicated 2.66 Marla Commercial on 8 quarterly installments",
      "Adjacent to Wapda Town Ph-II & Khayaban-e-Jinnah corridor",
      "Remote booking & biometric verification support via Tahir Brothers",
    ],
  },
  {
    id: "union-downtown",
    name: "Union Downtown Spine",
    shortLabel: "Downtown",
    zoneType: "commercial",
    status: "2.5 km Flagship Commercial Corridor",
    progress: 85,
    availableSizes: "4, 6, 8 & 10 Marla Commercial",
    highlight: "Main Abdul Sattar Edhi Road & 150-ft Pine Avenue trophy commercial belt",
    details: [
      "Multi-story commercial plaza & corporate tower frontage",
      "Direct dual-road visibility connecting Kadir Topbas Chowk to Edhi Road",
      "Official 2-year commercial plans from PKR 4.50 Cr to 21.50 Cr",
    ],
  },
];

export const LOCATION_DISTANCES = [
  { time: "0 Min", place: "Main Abdul Sattar Edhi Road & 150-ft Pine Avenue", note: "Direct Dual Frontage" },
  { time: "1 Min", place: "Kadir Topbas Chowk & Wapda Town Phase II", note: "Immediate Neighborhood" },
  { time: "4 Min", place: "Raiwind Road & Khayaban-e-Jinnah", note: "Signal-Free Connectivity" },
  { time: "6 Min", place: "Johar Town, Expo Center & Emporium Mall", note: "Commercial & Retail Hub" },
  { time: "8 Min", place: "Shaukat Khanum Hospital & UCP / UMT", note: "Healthcare & Universities" },
  { time: "10 Min", place: "Lahore Ring Road (Southern Loop) & Motorway", note: "City-Wide & Airport Access" },
];

export const SAFE_BOOKING_STEPS = [
  {
    step: "01",
    title: "Plot & Block Consultation",
    desc: "Compare Blocks A–F, Overseas Block, and Union Downtown Commercial with Hafiz Ahmad Raza via office meeting, site tour, or live WhatsApp video tour.",
  },
  {
    step: "02",
    title: "Direct Pay Order to Union Developers",
    desc: "For 100% financial safety, booking Pay Orders / Cross Cheques are made directly in favor of Union Developers — never into an unauthorized personal account.",
  },
  {
    step: "03",
    title: "Official File & LDA Verification",
    desc: "Every plot serial number, allotment document, and LDA-approved block status is verified directly through Union Town management records.",
  },
  {
    step: "04",
    title: "Allotment, Transfer & Construction",
    desc: "Complete end-to-end assistance with official receipts, biometric transfer, installment reminders, and turnkey house or plaza construction.",
  },
];

export const CONSTRUCTION_SERVICES = [
  {
    id: "grey",
    title: "A+ Grey Structure Construction",
    rate: "From PKR 2,350 / Sq. Ft.",
    tagline: "Grade-60 Steel, First-Class Bricks & Branded Cement",
    desc: "Engineered excavation, termite proofing, DPC, RCC pouring, plumbing conduits, and electrical piping executed under strict site supervision.",
    bullets: [
      "Amreli / Mughal Grade-60 deformed steel",
      "Maple Leaf / Bestway / DG cement guarantee",
      "Stage-wise billing with zero hidden markups",
    ],
  },
  {
    id: "turnkey",
    title: "Luxury Turnkey Finishing",
    rate: "From PKR 4,400 / Sq. Ft.",
    tagline: "Designer Interiors Ready for Key Handover",
    desc: "Complete architectural finishing including imported porcelain tiles, solid ash-wood doors, modular kitchens, false ceilings, and designer sanitaryware.",
    bullets: [
      "Master / Grohe / Porta sanitary fittings",
      "Pakistan Cables & Schneider electrical gear",
      "Weekly WhatsApp photo/video progress reports for Overseas owners",
    ],
  },
  {
    id: "design",
    title: "LDA Drawings & 3D Architecture",
    rate: "Complimentary with Turnkey",
    tagline: "Modern Elevations & Structural Engineering",
    desc: "Custom 3 Marla, 5 Marla, 10 Marla, and 1 Kanal floor plans, photorealistic 3D front elevations, and LDA submission drawings.",
    bullets: [
      "Space-optimized contemporary floor plans",
      "3D exterior & interior walkthrough views",
      "Full structural & MEP engineering pack",
    ],
  },
  {
    id: "commercial",
    title: "Commercial Plaza Development",
    rate: "Custom BOQ Proposal",
    tagline: "Union Downtown & Pine Avenue Multi-Story Plazas",
    desc: "Turnkey execution for 2.66, 4, 6, 8 & 10 Marla commercial plazas — basement excavation, frame structures, glass facades, and elevator shafts.",
    bullets: [
      "High-load commercial RCC structural frame",
      "Modern curtain-wall & aluminum cladding",
      "Designed for maximum rental yield",
    ],
  },
];

export interface FAQItem {
  q: string;
  a: string;
  externalLink?: {
    label: string;
    href: string;
  };
}

export const UNION_TOWN_FAQS: FAQItem[] = [
  {
    q: "Is Union Town Lahore LDA Approved?",
    a: "Yes. Union Town Lahore by Union Developers holds an LDA Approved Revised Layout spanning 1,532.3 Kanal in Mouza Khamba covering Blocks A–G on Main Abdul Sattar Edhi Road and 150-ft Pine Avenue, providing complete legal title security.",
    externalLink: {
      label: "Verify on Official LDA Approved Schemes Portal",
      href: SITE_CONFIG.ldaVerificationUrl,
    },
  },
  {
    q: "What plot sizes are available in Union Town Lahore?",
    a: "Residential plots are available in 3 Marla, 5 Marla, 10 Marla, and 1 Kanal on a 2-Year Payment Plan across Blocks A–F & Overseas Block. Commercial plots include 2.66 Marla (Overseas & C Block) and 4, 6, 8, and 10 Marla in Union Downtown along Abdul Sattar Edhi Road and Pine Avenue.",
  },
  {
    q: "How can Overseas Pakistanis safely book a plot from UK, UAE, USA, or KSA?",
    a: "Tahir Brothers Estate & Builders offers a dedicated Overseas Desk led by Hafiz Ahmad Raza. We arrange live WhatsApp video site tours, share the verified CAD Master Plan, and guide you to issue payment directly in favor of Union Developers with official receipts couriered or delivered to your family.",
  },
  {
    q: "What is the current on-ground development status of Union Town?",
    a: "Development is progressing rapidly across Blocks A through F and the Overseas Block. Block E Community Park is inaugurated and operational, the Site Office in Block B is functioning, Corporate Office & Customer Support Center are nearing completion, road carpeting is active in Block C, street grading is underway in Block F, and commercial plazas are already rising in Block D.",
  },
  {
    q: "Do Tahir Brothers also construct houses and plazas after plot possession?",
    a: "Yes. Through Tahir Brothers Builders Division, we provide complete A+ Grey Structure, Luxury Turnkey House Construction, LDA Architectural Drawings, and Commercial Plaza construction with transparent BOQ pricing.",
  },
];
