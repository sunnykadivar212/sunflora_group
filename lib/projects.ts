/**
 * RESIDENTIAL PORTFOLIO DATA (2BHK, 3BHK, 4BHK APARTMENTS & VILLAS)
 * -------------------------------------------------------------------------
 * Each project automatically generates a dedicated detail page at
 * /projects/[slug] and appears in the filterable gallery on /projects.
 */

export type ProjectCategory = "Apartments" | "Villas";
export type ProjectConfigTag = "2BHK" | "3BHK" | "4BHK" | "Villa";
export type ProjectStatus = "Completed" | "Ongoing";

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectUnitSpec {
  type: string;
  area: string;
  layout: string;
  parking: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  configurations: ProjectConfigTag[];
  status: ProjectStatus;
  sectorTag: string;
  location: string;
  area: string;
  year: string;
  duration: string;
  client: string;
  heroImage: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  unitSpecs: ProjectUnitSpec[];
  gallery: ProjectGalleryItem[];
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "sunflora-crest-apartments",
    title: "Sunflora Crest Residences",
    category: "Apartments",
    configurations: ["2BHK", "3BHK"],
    status: "Completed",
    sectorTag: "2BHK & 3BHK Residential Apartments",
    location: "Whitefield, Bengaluru",
    area: "1,140 – 1,780 sq ft (64 Units)",
    year: "2025",
    duration: "22 Months",
    client: "64 Homeowner Families",
    heroImage: "/images/apartment-2bhk.jpg",
    summary:
      "A sunlit 7-story gated residential apartment community featuring cross-ventilated 2BHK and 3BHK family flats with a landscaped podium garden.",
    challenge:
      "Designing 64 apartments on a compact urban parcel so every 2BHK and 3BHK home enjoys two-side daylight, privacy, and zero shared bedroom walls.",
    solution:
      "Engineered a staggered H-wing RCC floor plate with central landscaped courts, sunken utility balconies, and podium-level vehicle-free walkways.",
    highlights: [
      "Vastu-compliant 2BHK (1,140–1,280 sq ft) & 3BHK (1,590–1,780 sq ft) units",
      "Vehicle-free landscaped podium & children's play park",
      "Rooftop fitness lounge, party deck & solar water heating",
      "100% Occupancy Certificate received ahead of schedule",
    ],
    unitSpecs: [
      {
        type: "2BHK Smart",
        area: "1,140 – 1,280 sq ft",
        layout: "2 Bed • 2 Bath • Balcony + Utility",
        parking: "1 Covered Car Bay",
      },
      {
        type: "3BHK Corner",
        area: "1,590 – 1,780 sq ft",
        layout: "3 Bed • 3 Bath • 2 Balconies + Utility",
        parking: "1–2 Covered Car Bays",
      },
    ],
    gallery: [
      {
        src: "/images/apartment-2bhk.jpg",
        alt: "Sunflora Crest 2BHK and 3BHK residential apartment elevation",
        caption: "South facade with spacious glass-railing balconies and podium garden",
      },
      {
        src: "/images/interior-living.jpg",
        alt: "Sunflora Crest 3BHK apartment living and dining interior",
        caption: "Bright open-plan living-dining finish inside a 3BHK corner unit",
      },
      {
        src: "/images/about-team-site.jpg",
        alt: "Sunflora engineering team during quality inspection",
        caption: "Pre-handover 42-point structural & finishing inspection",
      },
    ],
    featured: true,
  },
  {
    slug: "sunflora-courtyard-villas",
    title: "Sunflora Courtyard Villas",
    category: "Villas",
    configurations: ["Villa", "4BHK"],
    status: "Completed",
    sectorTag: "Gated Luxury G+1 Villas",
    location: "Sarjapur Road, Bengaluru",
    area: "3,250 – 4,400 sq ft (18 Villas)",
    year: "2025",
    duration: "18 Months",
    client: "18 Villa Homeowners",
    heroImage: "/images/villa-luxury.jpg",
    summary:
      "An intimate gated enclave of 18 contemporary G+1 luxury villas combining natural limestone facades, private lawns, and shaded courtyard decks.",
    challenge:
      "Delivering independent villa privacy alongside underground utilities, stormwater recharge, and resort-grade clubhouse infrastructure.",
    solution:
      "Built deep-footing RCC frames with double-height dining volumes, concealed rainwater recharge pits per plot, and custom timber pergola terraces.",
    highlights: [
      "18 independent 4BHK G+1 villas with private landscaped lawns",
      "Double-height family living & dining courtyard",
      "Private 2-car covered porch with EV charging point",
      "Gated clubhouse with temperature-controlled plunge pool",
    ],
    unitSpecs: [
      {
        type: "4BHK Garden Villa",
        area: "3,250 – 3,650 sq ft",
        layout: "4 Bed • Family Lounge • Lawn & Porch",
        parking: "2 Covered Car Bays",
      },
      {
        type: "4BHK Corner Estate Villa",
        area: "4,100 – 4,400 sq ft",
        layout: "4 Bed + Study • Plunge Pool Deck • Terrace",
        parking: "2–3 Covered Car Bays",
      },
    ],
    gallery: [
      {
        src: "/images/villa-luxury.jpg",
        alt: "Sunflora Courtyard modern G+1 luxury villa exterior",
        caption: "Contemporary limestone and warm timber villa elevation",
      },
      {
        src: "/images/villa-courtyard.jpg",
        alt: "Private villa courtyard deck and plunge pool at dusk",
        caption: "Private courtyard patio, pergola & plunge pool option",
      },
      {
        src: "/images/interior-living.jpg",
        alt: "Villa living room with floor-to-ceiling glazing",
        caption: "Sunlit living pavilion opening to the private garden",
      },
    ],
    featured: true,
  },
  {
    slug: "sunflora-horizon-sky-residences",
    title: "Sunflora Horizon Sky Towers",
    category: "Apartments",
    configurations: ["3BHK", "4BHK"],
    status: "Ongoing",
    sectorTag: "3BHK & 4BHK Luxury Apartments",
    location: "Hebbal, North Bengaluru",
    area: "1,850 – 3,050 sq ft (96 Units)",
    year: "2026 (Est. Q4)",
    duration: "28 Months",
    client: "Sunflora Signature Development",
    heroImage: "/images/apartment-4bhk.jpg",
    summary:
      "Twin luxury residential towers offering expansive 3BHK and 4BHK apartments with cantilevered sky decks, double-height lobby, and lake-facing views.",
    challenge:
      "Achieving column-free 24-foot living-dining spans and wide cantilevered terraces across 18 floors without compromising seismic stiffness.",
    solution:
      "Utilized post-tensioned flat slabs with shear-wall cores, high-grade M40 concrete, and thermally broken double-glazed facade sliders.",
    highlights: [
      "Spacious 3BHK (1,850 sq ft) & flagship 4BHK (2,650–3,050 sq ft) layouts",
      "Only 4 corner apartments per floor for total privacy",
      "Grand double-height reception lounge & indoor heated pool",
      "Structural superstructure 90% complete; finishes underway",
    ],
    unitSpecs: [
      {
        type: "3BHK Luxe",
        area: "1,850 – 1,980 sq ft",
        layout: "3 Bed • 3 Bath • Wide Sky Deck + Study",
        parking: "2 Covered Car Bays",
      },
      {
        type: "4BHK Sky Residence",
        area: "2,650 – 3,050 sq ft",
        layout: "4 Bed • Private Foyer • Staff Room • Wrap Deck",
        parking: "2–3 Covered Car Bays",
      },
    ],
    gallery: [
      {
        src: "/images/apartment-4bhk.jpg",
        alt: "Sunflora Horizon 3BHK and 4BHK luxury apartment tower",
        caption: "Twilight view of cantilevered sky decks & grand drop-off lobby",
      },
      {
        src: "/images/interior-living.jpg",
        alt: "4BHK sky residence living room preview",
        caption: "Sample 4BHK living-dining interior with Italian marble finish",
      },
      {
        src: "/images/project-ongoing-1.jpg",
        alt: "Active residential tower structural construction",
        caption: "Tower concrete core & formwork progress on site",
      },
    ],
    featured: true,
  },
  {
    slug: "sunflora-meadow-villas",
    title: "Sunflora Meadow Triplex Villas",
    category: "Villas",
    configurations: ["Villa"],
    status: "Ongoing",
    sectorTag: "G+2 Triplex Gated Villas",
    location: "Devanahalli, Bengaluru",
    area: "2,900 – 3,950 sq ft (24 Villas)",
    year: "2026 (Est. Q3)",
    duration: "20 Months",
    client: "24 Villa Plots & Custom Builds",
    heroImage: "/images/villa-courtyard.jpg",
    summary:
      "Active construction of 24 resort-inspired G+2 triplex villas featuring private landscaped courtyards, home elevator shafts, and rooftop lounges.",
    challenge:
      "Maintaining bespoke interior customization across 24 villas simultaneously while keeping underground services and handover dates tightly synchronized.",
    solution:
      "Standardized structural RCC shells with modular interior customization packages and dedicated villa-by-villa QA checklists.",
    highlights: [
      "G+2 triplex villa plans (2,900 – 3,950 sq ft) with lift provision",
      "Private backyard courtyard & upper terrace entertaining deck",
      "70% open green avenue space with jogging & cycling tracks",
      "Phase 1 structure completed; interior stone & glazing underway",
    ],
    unitSpecs: [
      {
        type: "3BHK + Family Villa",
        area: "2,900 – 3,150 sq ft",
        layout: "3 Bed + Home Office • G+1 • Garden Patio",
        parking: "2 Covered Car Bays",
      },
      {
        type: "4BHK Triplex Villa",
        area: "3,550 – 3,950 sq ft",
        layout: "4 Bed + Lounge • G+2 • Terrace Pergola",
        parking: "2 Covered Car Bays",
      },
    ],
    gallery: [
      {
        src: "/images/villa-courtyard.jpg",
        alt: "Sunflora Meadow triplex villa courtyard and pool deck",
        caption: "Courtyard patio, timber pergola & plunge pool layout",
      },
      {
        src: "/images/villa-luxury.jpg",
        alt: "Sunflora Meadow villa street elevation",
        caption: "Front elevation with covered car porch and landscaped lawn",
      },
      {
        src: "/images/project-ongoing-1.jpg",
        alt: "Active villa enclave formwork and framing",
        caption: "Ongoing RCC superstructure & perimeter development",
      },
    ],
    featured: true,
  },
  {
    slug: "sunflora-greens-2bhk-enclave",
    title: "Sunflora Greens 2BHK Enclave",
    category: "Apartments",
    configurations: ["2BHK"],
    status: "Completed",
    sectorTag: "Dedicated 2BHK Family Apartments",
    location: "Electronic City Phase II, Bengaluru",
    area: "1,080 – 1,240 sq ft (48 Units)",
    year: "2024",
    duration: "17 Months",
    client: "48 Young Families",
    heroImage: "/images/apartment-2bhk.jpg",
    summary:
      "A thoughtfully engineered 48-home boutique apartment building dedicated exclusively to smart, sunlit 2BHK residences near major tech corridors.",
    challenge:
      "Maximizing usable carpet area and storage inside a 1,100 sq ft footprint while keeping monthly association maintenance low.",
    solution:
      "Designed zero-corridor-waste layouts with full-height wardrobe niches, solar common-area lighting, and dual-source rainwater harvesting.",
    highlights: [
      "100% 2BHK layouts (1,080 – 1,240 sq ft) with 2 full bathrooms",
      "Cross-ventilated living rooms opening onto 6-ft wide balconies",
      "Rooftop solar array cutting common electricity bills by 45%",
      "Delivered on time with 100% units occupied",
    ],
    unitSpecs: [
      {
        type: "2BHK Classic",
        area: "1,080 sq ft",
        layout: "2 Bed • 2 Bath • Living/Dining • Balcony",
        parking: "1 Covered Car Bay",
      },
      {
        type: "2BHK Grande",
        area: "1,240 sq ft",
        layout: "2 Bed • 2 Bath • Study Nook • Utility Balcony",
        parking: "1 Covered Car Bay",
      },
    ],
    gallery: [
      {
        src: "/images/apartment-2bhk.jpg",
        alt: "Sunflora Greens 2BHK boutique apartment building",
        caption: "Street-facing elevation with landscaped greenery",
      },
      {
        src: "/images/interior-living.jpg",
        alt: "2BHK apartment bright living room interior",
        caption: "Zero-waste open living and dining layout",
      },
      {
        src: "/images/about-team-site.jpg",
        alt: "Site team final inspection",
        caption: "Final snag-list review before homeowner handover",
      },
    ],
  },
  {
    slug: "sunflora-parkview-residences",
    title: "Sunflora Parkview 2, 3 & 4BHK",
    category: "Apartments",
    configurations: ["2BHK", "3BHK", "4BHK"],
    status: "Ongoing",
    sectorTag: "2BHK, 3BHK & 4BHK Integrated Tower",
    location: "Kanakapura Road, Bengaluru",
    area: "1,220 – 2,680 sq ft (80 Units)",
    year: "2026 (Est. Q4)",
    duration: "26 Months",
    client: "Multi-Family Residential Community",
    heroImage: "/images/hero-residences.jpg",
    summary:
      "An all-configuration residential community thoughtfully housing 2BHK, 3BHK, and 4BHK apartments around a central 1-acre landscaped park.",
    challenge:
      "Blending compact 2BHK homes, family 3BHKs, and expansive 4BHK corner suites into one harmonious, structurally efficient tower grid.",
    solution:
      "Created modular structural bays that allow clean column alignment from basement parking up through 2BHK, 3BHK, and top-floor 4BHK residences.",
    highlights: [
      "Complete choice of 2BHK, 3BHK & 4BHK homes in one gated community",
      "12,000 sq ft resident clubhouse, gym & indoor badminton court",
      "Overlooking 1-acre vehicle-free central garden",
      "RERA approved • Masonry & MEP rough-in in progress",
    ],
    unitSpecs: [
      {
        type: "2BHK Park Facing",
        area: "1,220 sq ft",
        layout: "2 Bed • 2 Bath • Balcony + Utility",
        parking: "1 Covered Car Bay",
      },
      {
        type: "3BHK Family",
        area: "1,710 sq ft",
        layout: "3 Bed • 3 Bath • Dining Deck + Utility",
        parking: "1–2 Covered Car Bays",
      },
      {
        type: "4BHK Signature",
        area: "2,680 sq ft",
        layout: "4 Bed • Family Lounge • Dual Decks",
        parking: "2 Covered Car Bays",
      },
    ],
    gallery: [
      {
        src: "/images/hero-residences.jpg",
        alt: "Sunflora Parkview residential community view",
        caption: "Architectural perspective of apartments & landscaped park",
      },
      {
        src: "/images/apartment-4bhk.jpg",
        alt: "Upper-floor 3BHK and 4BHK balcony facade",
        caption: "Cantilevered corner balconies for 3BHK & 4BHK wings",
      },
      {
        src: "/images/interior-living.jpg",
        alt: "Show flat interior living area",
        caption: "Model apartment living room & natural wood detailing",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export type FilterOption =
  | "All"
  | "2BHK"
  | "3BHK"
  | "4BHK"
  | "Villas"
  | "Ongoing"
  | "Completed";

export const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "2BHK",
  "3BHK",
  "4BHK",
  "Villas",
  "Ongoing",
  "Completed",
];

export function isValidFilterOption(value?: string): value is FilterOption {
  return Boolean(value && FILTER_OPTIONS.includes(value as FilterOption));
}
