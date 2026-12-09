/**
 * CENTRALIZED SITE CONFIGURATION & CONTENT
 * -------------------------------------------------------------------------
 * Replace the contact details, city/region, RERA registration, and team bios
 * below with your exact company details. Every page reads from this file.
 */

export const COMPANY = {
  name: "Sunflora Construction",
  shortName: "Sunflora",
  legalName: "Sunflora Construction Group",
  tagline: "2BHK, 3BHK & 4BHK Apartments and Signature Villas.",

  cityState: "Bengaluru, Karnataka",
  serviceArea: "Whitefield, Sarjapur Road, Hebbal & Greater Bengaluru",
  streetAddress: "482, 100 Feet Road, Indiranagar, Bengaluru 560038",

  // Contact channels (update phone, WhatsApp, and email)
  phoneDisplay: "+91 98450 01940",
  phoneHref: "tel:+919845001940",
  whatsappNumber: "919845001940",
  whatsappHref:
    "https://wa.me/919845001940?text=Hello%2C%20I%20would%20like%20details%20about%20your%202BHK%2C%203BHK%2C%204BHK%20apartments%20and%20villas.",
  email: "sales@sunfloragroup.example",

  workingHours: [
    { days: "Monday - Saturday", hours: "9:30 AM - 7:00 PM" },
    { days: "Sunday", hours: "10:00 AM - 5:00 PM (Site Visits Open)" },
  ],

  foundedYear: 2008,
  licenseNumber: "PRM/KA/RERA/1251/446",
  insuranceCoverage: "RERA Registered • ISO 9001:2015 Certified",

  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Bengaluru,India&output=embed",
  googleMapsLink: "https://maps.google.com/?q=Bengaluru,India",
};

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const STATS: StatItem[] = [
  {
    value: 32,
    suffix: "+",
    label: "Residential Projects",
    detail: "2BHK, 3BHK, 4BHK apartment towers & villa enclaves",
  },
  {
    value: 18,
    suffix: "+",
    label: "Years of Excellence",
    detail: "Delivering on-schedule homes since 2008",
  },
  {
    value: 1450,
    suffix: "+",
    label: "Happy Families",
    detail: "Homeowners living across our apartments & villas",
  },
  {
    value: 100,
    suffix: "%",
    label: "On-Time Handover",
    detail: "RERA-aligned milestones & 10-year structural warranty",
  },
];

export interface HomeConfigurationItem {
  id: "2bhk" | "3bhk" | "4bhk" | "villa";
  badge: string;
  title: string;
  areaRange: string;
  idealFor: string;
  summary: string;
  specs: string[];
  image: string;
  filterKey: "2BHK" | "3BHK" | "4BHK" | "Villas";
  quoteType: string;
}

export const HOME_CONFIGURATIONS: HomeConfigurationItem[] = [
  {
    id: "2bhk",
    badge: "2BHK Apartments",
    title: "Smart 2BHK Residences",
    areaRange: "1,080 – 1,320 sq ft",
    idealFor: "Young families & professionals",
    summary:
      "Vastu-compliant corner apartments engineered with zero wasted corridor space, sunlit living areas, and cross-ventilated bedrooms.",
    specs: [
      "2 Bedrooms • 2 Bathrooms",
      "Living-Dining + Sit-Out Balcony",
      "Modular Utility & Covered Parking",
    ],
    image: "/images/apartment-2bhk.jpg",
    filterKey: "2BHK",
    quoteType: "2BHK Residential Apartment",
  },
  {
    id: "3bhk",
    badge: "3BHK Apartments",
    title: "Spacious 3BHK Homes",
    areaRange: "1,580 – 1,980 sq ft",
    idealFor: "Growing families needing space & privacy",
    summary:
      "Expansive three-bedroom residences balancing generous entertaining zones, dedicated work-from-home nooks, and wide landscaped-view decks.",
    specs: [
      "3 Bedrooms • 3 Bathrooms",
      "Wide Balcony + Utility & Store",
      "1–2 Covered Car Parkings",
    ],
    image: "/images/interior-living.jpg",
    filterKey: "3BHK",
    quoteType: "3BHK Residential Apartment",
  },
  {
    id: "4bhk",
    badge: "4BHK Apartments",
    title: "Grand 4BHK Sky Homes",
    areaRange: "2,400 – 3,150 sq ft",
    idealFor: "Multi-generational & luxury living",
    summary:
      "Low-density flagship apartments featuring private entrance foyers, family lounges, staff quarters, and panoramic dual-aspect terraces.",
    specs: [
      "4 Bedrooms • Family Lounge • 4 Baths",
      "Private Lift Lobby & Wrap Deck",
      "2 Covered Car Parkings",
    ],
    image: "/images/apartment-4bhk.jpg",
    filterKey: "4BHK",
    quoteType: "4BHK Residential Apartment",
  },
  {
    id: "villa",
    badge: "Luxury Villas",
    title: "Independent & Gated Villas",
    areaRange: "2,850 – 4,800 sq ft",
    idealFor: "Land privacy with resort club amenities",
    summary:
      "Architectural G+1 and triplex villas crafted with natural stone cladding, private lawn courtyards, terrace lounges, and 24/7 gated security.",
    specs: [
      "G+1 / G+2 Triplex (3 to 5 Bedrooms)",
      "Private Garden, Courtyard & Terrace",
      "2-Car Porch & EV Charging Point",
    ],
    image: "/images/villa-luxury.jpg",
    filterKey: "Villas",
    quoteType: "Luxury Independent / Gated Villa",
  },
];

export type ServiceIconName =
  | "apartment"
  | "penthouse"
  | "villa"
  | "residential"
  | "construction"
  | "interior"
  | "management";

export interface ServiceItem {
  id: string;
  title: string;
  icon: ServiceIconName;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  image: string;
  quoteType: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "apartments-2bhk-3bhk",
    title: "2BHK & 3BHK Apartments",
    icon: "apartment",
    shortDesc:
      "Thoughtfully planned mid-rise and high-rise gated residential apartments built for natural light, cross-ventilation, and lasting value.",
    fullDesc:
      "Our 2BHK and 3BHK apartment communities combine earthquake-resistant RCC shear-wall construction with smart, zero-dead-space floor plans, landscaped podium gardens, and family clubhouses.",
    deliverables: [
      "2BHK flats (1,080 – 1,320 sq ft) & 3BHK flats (1,580 – 1,980 sq ft)",
      "Vastu-aligned layouts with wide balconies",
      "High-speed passenger & service elevators",
      "100% power backup & rainwater harvesting",
    ],
    image: "/images/apartment-2bhk.jpg",
    quoteType: "2BHK Residential Apartment",
  },
  {
    id: "apartments-4bhk",
    title: "4BHK Luxury Residences",
    icon: "penthouse",
    shortDesc:
      "Low-density flagship 4BHK apartments and sky-deck residences with private foyers, family lounges, and premium finishes.",
    fullDesc:
      "Designed for multi-generational families seeking villa-scale volume in a secure vertical community—featuring wide-span living rooms, en-suite bedrooms, and panoramic glazing.",
    deliverables: [
      "Expansive 4BHK floor plates (2,400 – 3,150 sq ft)",
      "Private lift foyer & separate staff utility access",
      "UPVC / anodized acoustic double-glazed windows",
      "Italian-style marble flooring & VRV AC readiness",
    ],
    image: "/images/apartment-4bhk.jpg",
    quoteType: "4BHK Residential Apartment",
  },
  {
    id: "luxury-villas",
    title: "Gated Community Villas",
    icon: "villa",
    shortDesc:
      "Independent G+1 and triplex designer villas inside serene gated enclaves with private lawns, courtyards, and clubhouses.",
    fullDesc:
      "Experience the independence of owning land without sacrificing gated security or lifestyle amenities. Each villa features bespoke facades, landscaped backyards, and sunlit double-height dining zones.",
    deliverables: [
      "G+1 & G+2 duplex/triplex villas (2,850 – 4,800 sq ft)",
      "Private front lawn, courtyard & rooftop deck",
      "Optional private plunge pool & home elevator",
      "Dedicated 2-car porch with EV charging point",
    ],
    image: "/images/villa-luxury.jpg",
    quoteType: "Luxury Independent / Gated Villa",
  },
  {
    id: "custom-villas",
    title: "Custom Villa Construction",
    icon: "construction",
    shortDesc:
      "Turnkey architectural design and end-to-end villa construction on your private plot with transparent milestone billing.",
    fullDesc:
      "Already own a residential plot? Our architects, structural engineers, and site managers design and build a one-of-a-kind villa tailored to your family, soil conditions, and budget.",
    deliverables: [
      "Soil testing, architectural & 3D elevation design",
      "Municipal plan sanctions & utility approvals",
      "Fe550D steel & certified ready-mix concrete",
      "Open-book BOQ & stage-wise payment schedule",
    ],
    image: "/images/villa-courtyard.jpg",
    quoteType: "Custom Villa Construction (On Your Plot)",
  },
  {
    id: "interior",
    title: "Turnkey Home Interiors",
    icon: "interior",
    shortDesc:
      "Complete apartment and villa interior fit-outs—modular kitchens, wardrobes, false ceilings, stone cladding, and smart lighting.",
    fullDesc:
      "Move in seamlessly with factory-finished cabinetry, custom woodwork, concealed architectural lighting, and smart home automation executed by our in-house interior craftspeople.",
    deliverables: [
      "Modular kitchens with quartz/granite counters",
      "Floor-to-ceiling wardrobes & TV consoles",
      "Acoustic ceilings & warm cove lighting",
      "Smart locks, video doorbells & lighting control",
    ],
    image: "/images/interior-living.jpg",
    quoteType: "Residential Interior Fit-Out",
  },
  {
    id: "management",
    title: "Clubhouse & Estate Amenities",
    icon: "management",
    shortDesc:
      "Resort-grade community infrastructure—swimming pools, gyms, walking tracks, solar lighting, and 24/7 security systems.",
    fullDesc:
      "Every Sunflora apartment complex and villa enclave is backed by durable community infrastructure, sewage treatment, rainwater recharge pits, and dedicated facility handover support.",
    deliverables: [
      "Clubhouse, indoor gym & multipurpose hall",
      "Landscaped podiums, parks & senior citizen sit-outs",
      "STP, organic waste converter & solar common power",
      "24/7 CCTV perimeter & intercom security",
    ],
    image: "/images/about-team-site.jpg",
    quoteType: "3BHK Residential Apartment",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Transparent Cost & Milestones",
    description:
      "Clear all-inclusive cost sheets for 2BHK, 3BHK, 4BHK units and custom villa contracts—no hidden charges or surprise escalations.",
    metric: "100% Transparent",
  },
  {
    title: "On-Time Possession Guarantee",
    description:
      "Disciplined critical-path scheduling and pre-procured materials ensure your apartment or villa is ready on the promised handover date.",
    metric: "On-Schedule Handover",
  },
  {
    title: "Earthquake-Resistant RCC Build",
    description:
      "Built using Fe550D grade steel, M25/M30 certified ready-mix concrete, and independent third-party cube & soil strength testing.",
    metric: "Lab-Tested Quality",
  },
  {
    title: "Vastu & Natural Light Layouts",
    description:
      "Every 2BHK, 3BHK, 4BHK apartment and villa is oriented for cross-ventilation, privacy between rooms, and generous balcony daylight.",
    metric: "Zero Dead Space",
  },
  {
    title: "Dedicated Site Engineer",
    description:
      "Homeowners and custom villa clients receive weekly site progress photos, quality checklists, and direct access to the site engineer.",
    metric: "Weekly Site Logs",
  },
  {
    title: "10-Year Structural Warranty",
    description:
      "Every Sunflora home comes with a comprehensive 10-year structural integrity warranty plus 1-year waterproofing & workmanship cover.",
    metric: "10-Year Warranty",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  summary: string;
  details: string;
  deliverables: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Consultation",
    duration: "Week 1",
    summary:
      "Guided site visit or plot walk-through to match you with the right 2BHK, 3BHK, 4BHK floor plan or villa layout.",
    details:
      "Meet our residential advisors at our experience center or on-site. Whether selecting a ready-plan apartment or planning a custom villa on your own plot, we align on rooms, sunlight, and budget.",
    deliverables: [
      "Guided model-home / site walk-through",
      "2BHK, 3BHK, 4BHK or Villa layout matching",
      "Transparent cost sheet & payment schedule",
    ],
  },
  {
    step: "02",
    title: "Floor Plan & Quote",
    duration: "Weeks 2 - 3",
    summary:
      "Detailed floor plans, 3D architectural elevations, material specifications, and locked-in unit or construction pricing.",
    details:
      "We finalize carpet/built-up area specs, sanitaryware and tile brands, electrical layouts, and any custom internal modifications before locking your agreement.",
    deliverables: [
      "Dimensioned 2D floor plans & 3D views",
      "Brand-wise material specification list",
      "Bank-loan & milestone payment plan",
    ],
  },
  {
    step: "03",
    title: "Approvals & Legal",
    duration: "Weeks 3 - 6",
    summary:
      "Complete RERA documentation, clear land title verification, municipal building sanctions, and home-loan coordination.",
    details:
      "Our legal and liaison team ensures 100% clear titles, municipal plan approvals, and fast-track home-loan processing with leading nationalized and private banks.",
    deliverables: [
      "Clear title & RERA compliance pack",
      "Municipal plan & utility sanctions",
      "Approved bank-loan project dossier",
    ],
  },
  {
    step: "04",
    title: "Construction",
    duration: "Build Phase",
    summary:
      "Precision RCC framing, masonry, waterproofing, MEP rough-ins, and architectural finishes under 42-point QA checks.",
    details:
      "From deep foundations and slab pours to bathroom waterproofing tests and stone flooring, our in-house engineers inspect every stage and share weekly photo updates.",
    deliverables: [
      "Weekly photo & milestone progress logs",
      "Concrete cube & waterproofing pressure tests",
      "Dedicated site engineer walk-throughs",
    ],
  },
  {
    step: "05",
    title: "Key Handover",
    duration: "Final Week",
    summary:
      "Joint homeowner snag inspection, Occupancy Certificate, society onboarding, and 10-year structural warranty activation.",
    details:
      "We walk every room of your 2BHK, 3BHK, 4BHK apartment or villa with you to verify switches, plumbing, joinery, and paint before handing over your keys.",
    deliverables: [
      "Room-by-room homeowner snag sign-off",
      "Occupancy Certificate & as-built MEP plans",
      "10-year structural & waterproofing warranty",
    ],
  },
];

export interface TeamMember {
  name: string;
  role: string;
  credentials: string;
  experience: string;
  bio: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Rajesh Kulkarni, M.Tech",
    role: "Founder & Managing Director",
    credentials: "M.Tech Structural Engg.",
    experience: "22 Years",
    bio: "Founded Sunflora in 2008 to bring transparent pricing, earthquake-safe engineering, and timely possession to residential apartments and villas.",
  },
  {
    name: "Ananya Deshmukh, COA",
    role: "Head of Residential Architecture",
    credentials: "B.Arch, COA, IGBC AP",
    experience: "15 Years",
    bio: "Leads space-efficient 2BHK, 3BHK & 4BHK apartment planning and daylight-first villa architecture across all Sunflora communities.",
  },
  {
    name: "Vikram Nair",
    role: "Director of Site Operations",
    credentials: "BE Civil, QA/QC Lead",
    experience: "19 Years",
    bio: "Oversees 14 project engineers, 42-point quality inspections, concrete testing, and on-schedule tower & villa handovers.",
  },
  {
    name: "Meera Krishnan",
    role: "Head of Customer Experience & Legal",
    credentials: "LLB, RERA Compliance",
    experience: "13 Years",
    bio: "Guides families smoothly from home booking and bank-loan documentation through transparent milestone billing and key handover.",
  },
];

export const CERTIFICATIONS = [
  {
    code: "RERA",
    title: "100% RERA Registered Projects",
    detail: "Complete statutory transparency, escrow protection & clear titles",
  },
  {
    code: "ISO 9001",
    title: "ISO 9001:2015 Quality Systems",
    detail: "42-point stage-gate inspection from foundation to final paint",
  },
  {
    code: "IGBC",
    title: "Green & Sustainable Homes",
    detail: "Rainwater harvesting, solar common power & low-VOC finishes",
  },
  {
    code: "WARRANTY",
    title: "10-Year Structural Protection",
    detail: "Guaranteed RCC durability & multi-stage terrace/bath waterproofing",
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  projectType: string;
  location: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Our 3BHK corner apartment feels airy all day with zero wasted space. Sunflora handed over the keys right on the promised date with complete transparency on every rupee.",
    author: "Arjun & Sneha Menon",
    role: "Apartment Homeowners",
    projectType: "3BHK Residence (1,740 sq ft)",
    location: "Whitefield, Bengaluru",
  },
  {
    quote:
      "We upgraded to a 4BHK sky residence for our joint family. The private foyer, acoustic windows, and spacious kitchen utility exceeded everything we saw in the market.",
    author: "Dr. Arvind & Kavita Rao",
    role: "Apartment Homeowners",
    projectType: "4BHK Sky Residence (2,680 sq ft)",
    location: "Hebbal, Bengaluru",
  },
  {
    quote:
      "Sunflora built our G+1 courtyard villa from scratch. Their site engineer sent weekly progress photos and the stone, timber, and waterproofing workmanship is rock solid.",
    author: "Karthik & Divya Shetty",
    role: "Villa Homeowners",
    projectType: "4BHK Gated Villa (3,650 sq ft)",
    location: "Sarjapur Road, Bengaluru",
  },
];
