"use client";

import { useState } from "react";
import { ArrowRight, BedDouble, Maximize, Sun } from "lucide-react";
import SocialCards, { type CardItem } from "@/components/ui/card-fan-carousel";
import { cn } from "@/lib/utils";

type GalleryTabKey = "all" | "2bhk" | "3bhk" | "4bhk" | "villas";

interface GalleryTabConfig {
  label: string;
  sectorValue: string;
  area: string;
  rooms: string;
  outdoor: string;
  cards: CardItem[];
}

const ALL_GALLERY_CARDS: CardItem[] = [
  {
    imgUrl:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
    alt: "Bright 2 BHK living and dining hall with natural oak accents",
    badge: "2 BHK · 1,260 sq ft",
    title: "Living & Dining Lounge",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80",
    alt: "3 BHK corner apartment interior with tall windows",
    badge: "3 BHK · 1,890 sq ft",
    title: "Corner Family Suite",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    alt: "4 BHK sky suite with full-height sliding glass doors",
    badge: "4 BHK · 2,850 sq ft",
    title: "Sky Suite Glass Deck",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    alt: "Morne Clair stone villa exterior with pool terrace",
    badge: "Villa · 4,800 sq ft",
    title: "Stone Ridge Pool Villa",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80",
    alt: "Open modular kitchen and island dining in 3 BHK residence",
    badge: "3 BHK · Kitchen",
    title: "Modular Island & Utility",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
    alt: "Independent luxury villa twilight facade with lawn",
    badge: "Villa · 5,200 sq ft",
    title: "Gated Courtyard Elevation",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1000&q=80",
    alt: "Master bedroom suite with terrace access in 4 BHK residence",
    badge: "4 BHK · Master Suite",
    title: "Walk-in & Terrace View",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80",
    alt: "Two-level contemporary villa with cantilevered overhang",
    badge: "Villa · 4,200 sq ft",
    title: "Duplex Garden Residence",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    alt: "Resort-style poolside lounge and outdoor deck",
    badge: "Villas · Clubhouse",
    title: "Pool & Landscaped Deck",
  },
];

const GALLERY_TABS: Record<GalleryTabKey, GalleryTabConfig> = {
  all: {
    label: "All Spaces",
    sectorValue: "3 BHK Residence",
    area: "1,150 – 6,200 sq ft",
    rooms: "2, 3 & 4 BHK Homes + Villas",
    outdoor: "Sit-out Balconies & Private Plunge Pools",
    cards: ALL_GALLERY_CARDS,
  },
  "2bhk": {
    label: "2 BHK",
    sectorValue: "2 BHK Residence",
    area: "1,150 – 1,380 sq ft",
    rooms: "2 Bedrooms · 2 Baths · Utility",
    outdoor: "Wide East / North Sit-out Balcony",
    cards: [
      ALL_GALLERY_CARDS[0],
      ALL_GALLERY_CARDS[4],
      ALL_GALLERY_CARDS[6],
      ALL_GALLERY_CARDS[1],
      {
        imgUrl:
          "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=80",
        alt: "2 BHK apartment tower facade",
        badge: "2 BHK · Aurelia",
        title: "Tower Facade & Podium",
      },
    ],
  },
  "3bhk": {
    label: "3 BHK",
    sectorValue: "3 BHK Residence",
    area: "1,650 – 2,150 sq ft",
    rooms: "3 Bedrooms · 3 Baths · Study Alcove",
    outdoor: "Dual Corner Balconies",
    cards: [
      ALL_GALLERY_CARDS[1],
      ALL_GALLERY_CARDS[4],
      ALL_GALLERY_CARDS[0],
      ALL_GALLERY_CARDS[6],
      {
        imgUrl:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
        alt: "3 BHK Horizon Crest residential elevation",
        badge: "3 BHK · Horizon Crest",
        title: "Parkview Tower Elevation",
      },
    ],
  },
  "4bhk": {
    label: "4 BHK",
    sectorValue: "4 BHK Residence",
    area: "2,450 – 3,150 sq ft",
    rooms: "4 En-Suite Bedrooms · Private Lift Lobby",
    outdoor: "Wrap-around 10-ft Sky Deck",
    cards: [
      ALL_GALLERY_CARDS[2],
      ALL_GALLERY_CARDS[6],
      ALL_GALLERY_CARDS[1],
      ALL_GALLERY_CARDS[4],
      {
        imgUrl:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
        alt: "4 BHK Sovereign Suites architectural exterior",
        badge: "4 BHK · Sovereign",
        title: "Low-Density Sky Residence",
      },
    ],
  },
  villas: {
    label: "Villas",
    sectorValue: "Luxury Villa",
    area: "3,600 – 6,200+ sq ft",
    rooms: "4–5 BHK Duplex · Staff Suite · Foyer",
    outdoor: "Private Plunge Pool & Garden Lawn",
    cards: [
      ALL_GALLERY_CARDS[3],
      ALL_GALLERY_CARDS[5],
      ALL_GALLERY_CARDS[7],
      ALL_GALLERY_CARDS[8],
      ALL_GALLERY_CARDS[2],
    ],
  },
};

interface GallerySectionProps {
  onSelectFloorPlan?: (sector: string, note: string) => void;
}

export function GallerySection({ onSelectFloorPlan }: GallerySectionProps) {
  const [activeTab, setActiveTab] = useState<GalleryTabKey>("all");
  const current = GALLERY_TABS[activeTab];

  const handleRequestPlan = () => {
    if (onSelectFloorPlan) {
      onSelectFloorPlan(
        current.sectorValue,
        `Requesting detailed floor plan & interior brochure for ${current.label} (${current.area}).`,
      );
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="gallery"
      className="overflow-hidden border-t border-[#e2dacd] bg-[#faf8f4] px-5 py-16 text-[#11100d] sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9a6b38] uppercase">
              Floor-Plan &amp; Space Gallery
            </span>
            <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
              Step inside our{" "}
              <span className="font-serif italic text-[#5d5448]">homes &amp; villas</span>
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[#dbd2c3] bg-[#f2ede4] p-1"
            role="tablist"
            aria-label="Filter gallery by home configuration"
          >
            {(Object.keys(GALLERY_TABS) as GalleryTabKey[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeTab === key}
                onClick={() => setActiveTab(key)}
                className={cn(
                  "rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors",
                  activeTab === key
                    ? "bg-[#11100d] text-[#faf8f4]"
                    : "text-[#574f45] hover:text-[#11100d]",
                )}
              >
                {GALLERY_TABS[key].label}
              </button>
            ))}
          </div>
        </div>

        {/* Compact Floor-Plan Quick Spec Strip */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[#e2dacd] bg-white px-5 py-4 sm:flex-row sm:items-center">
          <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3 sm:gap-6">
            <div className="flex items-center gap-2 text-[#4f483f]">
              <Maximize className="h-3.5 w-3.5 shrink-0 text-[#9a6b38]" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#11100d]">Area:</strong> {current.area}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#4f483f]">
              <BedDouble className="h-3.5 w-3.5 shrink-0 text-[#9a6b38]" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#11100d]">Layout:</strong> {current.rooms}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#4f483f]">
              <Sun className="h-3.5 w-3.5 shrink-0 text-[#9a6b38]" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#11100d]">Outdoor:</strong> {current.outdoor}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRequestPlan}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#11100d] px-4 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#faf8f4] uppercase transition-colors hover:bg-[#2a261f]"
          >
            <span>Get {current.label} Floor Plan</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Card Fan Carousel */}
        <div className="mt-4">
          <SocialCards key={activeTab} cards={current.cards} />
        </div>
      </div>
    </section>
  );
}
