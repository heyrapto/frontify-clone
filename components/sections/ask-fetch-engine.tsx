"use client";

import React, { useState } from "react";
import { HiChevronDown } from "react-icons/hi2";
import { LuSlidersHorizontal, LuTag } from "react-icons/lu";
import { BsCheckCircleFill } from "react-icons/bs";

interface EngineCard {
  id: number;
  frontSrc: string;
  backSrc: string;
  alt: string;
  isDropCard?: boolean;
}

const ENGINE_CARDS: EngineCard[] = [
  {
    id: 1,
    frontSrc: "/assets/gallery/frame-630-a.jpg",
    backSrc: "/assets/media/drop.jpg",
    alt: "Peter Obi — 2027 Presidential Candidate",
    isDropCard: true,
  },
  {
    id: 2,
    frontSrc: "/assets/gallery/frame-721-a.jpg",
    backSrc: "/assets/gallery/frame-721-b.jpg",
    alt: "Lagos skyline and Bola Ahmed Tinubu",
  },
  {
    id: 3,
    frontSrc: "/assets/gallery/frame-692-a.jpg",
    backSrc: "/assets/hero/hero-abuja-gate.jpg",
    alt: "Abuja park and Abuja City Gate",
  },
  {
    id: 4,
    frontSrc: "/assets/gallery/hero-a.jpg",
    backSrc: "/assets/gallery/frame-630-b.jpg",
    alt: "Abuja civic skyline and Atiku Abubakar",
  },
  {
    id: 5,
    frontSrc: "/assets/gallery/hero-c.jpg",
    backSrc: "/assets/gallery/frame-692-b.jpg",
    alt: "Abuja stadium and Rabiu Kwankwaso rally",
  },
  {
    id: 6,
    frontSrc: "/assets/gallery/frame-284-a.jpg",
    backSrc: "/assets/gallery/frame-284-b.jpg",
    alt: "National Assembly dome and Omoyele Sowore",
  },
];

const FILTER_DROPDOWNS = [
  { label: "Party", options: ["APC", "NDC", "ADC", "AAC"] },
  { label: "Topic", options: ["Economy", "Power", "Security"] },
  { label: "Region", options: ["North", "West", "East"] },
];

export function AskFetchEngineSection() {
  const [openFilter, setOpenFilter] = useState<string | null>(null);

  return (
    <section
      id="engineSection"
      className="relative z-30 w-full bg-[#f0f0eb] pt-16 md:pt-24 pb-20 md:pb-28 px-5 overflow-visible"
    >
      <div className="mx-auto max-w-[1160px] flex flex-col items-center">
        {/* Intro Heading (Scrolls up out of view before #enginePin locks) */}
        <div className="text-center max-w-[820px] mb-12 md:mb-14">
          <h2 className="font-serif text-[32px] sm:text-[46px] md:text-[56px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111110] md:whitespace-nowrap">
            Ask about it. Verify the facts.
          </h2>
          <p className="mt-4 text-[14px] md:text-[16px] leading-[1.55] text-[#242422]">
            Search by state or ask in plain English. The right manifesto or
            record surfaces in seconds, for every Nigerian voter.
          </p>
          <div className="mt-7">
            <a
              href="#guidelinesSection"
              className="inline-flex items-center justify-center rounded-full bg-[#008751] px-6 py-3 text-[13px] font-normal text-[#f0f0eb] hover:bg-[#006b3f] transition-colors"
            >
              Read voter guide
            </a>
          </div>
        </div>

        {/* Pinned Search Engine & 3D Flip Results Grid */}
        <div
          id="enginePin"
          className="relative w-full max-w-[920px] flex flex-col items-center"
        >
          {/* Search Bar + Suggestions Popover */}
          <div className="relative w-full max-w-[660px] z-30">
            <div className="flex items-center justify-between rounded-full border border-[#cbcbc5] bg-[#f0f0eb] pl-6 pr-1.5 py-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <input
                type="text"
                readOnly
                value=""
                placeholder="Search candidates, manifestos, or LGAs"
                aria-label="Search candidates, manifestos, or LGAs"
                className="engine-search-input w-full bg-transparent text-[14px] text-[#111110] placeholder:text-[#777772] focus:outline-none"
              />
              <a
                href="#guidelinesSection"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#e3e3dd] px-7 py-2.5 text-[13px] text-[#111110] hover:bg-[#d8d8d0] transition-colors"
              >
                Search
              </a>
            </div>

            {/* White Civic Search Suggestions Popover (revealed on scroll while typing) */}
            <div className="engine-search-dialog pointer-events-none absolute left-1/2 top-[calc(50%+8px)] w-[94%] -translate-x-1/2 rounded-lg bg-white border border-black/8 shadow-[0_18px_48px_rgba(0,0,0,0.12)] opacity-0 will-change-[opacity,transform,filter] z-999">
              <div className="flex flex-wrap items-center gap-2 border-b border-black/8 px-4 py-3 text-[12px] text-[#5c5c58]">
                <span>Filter:</span>
                <span className="rounded bg-[#f0f0eb] px-2.5 py-1 text-[#111110] font-medium">
                  exact pledge
                </span>
                <span className="h-3.5 w-px bg-black/15 mx-0.5" />
                {["and", "or", "state"].map((op) => (
                  <span
                    key={op}
                    className="rounded bg-[#f0f0eb] px-2.5 py-1 text-[#111110] font-medium"
                  >
                    {op}
                  </span>
                ))}
              </div>

              <div className="px-4 py-3.5 space-y-2.5 text-left">
                <div className="text-[11px] text-[#777772]">Suggestions</div>
                <div className="flex items-center gap-2 text-[13px] font-medium text-[#111110]">
                  <LuTag className="h-3.5 w-3.5 text-[#008751]" />
                  <span>power grid</span>
                </div>
                <div className="flex items-center gap-2 text-[13px] font-medium text-[#111110]">
                  <LuTag className="h-3.5 w-3.5 text-[#008751]" />
                  <span>economy</span>
                </div>
              </div>
            </div>

            {/* Filter Pills below Search Bar */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
              {FILTER_DROPDOWNS.map((filter) => {
                const isOpen = openFilter === filter.label;
                return (
                  <div key={filter.label} className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFilter(isOpen ? null : filter.label)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#e3e3dd] px-4 py-2 text-[12.5px] text-[#111110] hover:bg-[#d7d7d0] transition-colors cursor-pointer"
                    >
                      <span>{filter.label}</span>
                      <HiChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="absolute left-0 mt-1.5 w-32 rounded-lg bg-white border border-black/10 p-1 shadow-lg z-40">
                        {filter.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setOpenFilter(null)}
                            className="w-full text-left rounded px-2.5 py-1.5 text-[12px] text-[#111110] hover:bg-[#f0f0eb] cursor-pointer"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Results Grid + Breadcrumb */}
          <div className="mt-12 md:mt-14 w-full">
            <div className="mb-3 flex items-center justify-between text-[12.5px] text-[#5c5c58]">
              <div className="flex items-center gap-2">
                <span className="font-medium text-[#111110]">Records</span>
                <span className="rounded-full bg-[#e3e3dd] px-2 py-0.5 text-[11px] text-[#5c5c58]">
                  774 LGAs
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <LuSlidersHorizontal className="h-3.5 w-3.5" />
                <span>Sort by</span>
                <span className="font-medium text-[#111110]">
                  Verified first
                </span>
              </div>
            </div>

            {/* 3x2 Flippable Civic Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 md:gap-4">
              {ENGINE_CARDS.map((card) => (
                <div
                  key={card.id}
                  id={card.isDropCard ? "engine-drop-slot" : undefined}
                  className="relative aspect-[290/226] w-full perspective-1000"
                >
                  {/* Placeholder background stays behind when Card 1 detaches & drops to Voter Guide */}
                  {card.isDropCard && (
                    <div
                      className="absolute inset-0 rounded-[4px] bg-[#e5e5df]"
                      aria-hidden="true"
                    />
                  )}

                  <div
                    id={card.isDropCard ? "engine-drop-mover" : undefined}
                    className={
                      card.isDropCard
                        ? "absolute inset-0 z-40 will-change-transform"
                        : "h-full w-full"
                    }
                  >
                    <div
                      id={card.isDropCard ? "engine-drop-card" : undefined}
                      className="engine-result-card relative h-full w-full preserve-3d will-change-transform"
                    >
                      {/* Front face (initial pre-search Nigerian landmark) */}
                      <div className="engine-card-front absolute inset-0 overflow-hidden rounded-[4px] border border-[#cbcbc5] backface-hidden">
                        <img
                          src={card.frontSrc}
                          alt={card.alt}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Back face (revealed after 3D flip) */}
                      <div className="engine-card-back absolute inset-0 overflow-hidden rounded-[4px] border border-[#cbcbc5] backface-hidden rotate-y-180">
                        <img
                          src={card.backSrc}
                          alt={card.alt}
                          className="h-full w-full object-cover object-top"
                        />

                        {card.isDropCard && (
                          <span className="engine-drop-check absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#008751] shadow-md opacity-0">
                            <BsCheckCircleFill className="h-7 w-7" />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
