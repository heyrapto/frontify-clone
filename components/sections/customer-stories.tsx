"use client";

import React from "react";
import { IoPlay } from "react-icons/io5";
import { LuArrowUpRight } from "react-icons/lu";

interface CandidateProfile {
  name: string;
  role: string;
  poster: string;
  logo: string;
  logoWidth: string;
}

const PRESIDENTIAL_CANDIDATES: CandidateProfile[] = [
  {
    name: "Bola Ahmed Tinubu",
    role: "APC Presidential Candidate · With Kashim Shettima",
    poster: "/assets/stories/story-1.jpg",
    logo: "/assets/stories/apc-logo.svg",
    logoWidth: "h-4.5",
  },
  {
    name: "Peter Obi",
    role: "NDC Presidential Candidate · With Rabiu Kwankwaso",
    poster: "/assets/stories/story-2.jpg",
    logo: "/assets/stories/ndc-logo.svg",
    logoWidth: "h-5",
  },
  {
    name: "Atiku Abubakar",
    role: "ADC Presidential Candidate · With Rotimi Amaechi",
    poster: "/assets/stories/story-3.jpg",
    logo: "/assets/stories/adc-logo.svg",
    logoWidth: "h-4.5",
  },
  {
    name: "Omoyele Sowore",
    role: "AAC Presidential Candidate · Civic & Reform Ticket",
    poster: "/assets/stories/story-4.jpg",
    logo: "/assets/stories/aac-logo.svg",
    logoWidth: "h-4.5",
  },
];

export function CustomerStoriesSection() {
  return (
    <section
      id="storiesSection"
      className="w-full bg-[#f0f0eb] pt-16 md:pt-20 pb-24 md:pb-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1408px]">
        <div className="mx-auto max-w-[1040px] text-center">
          <h2 className="font-serif text-[32px] sm:text-[46px] md:text-[56px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111110] lg:whitespace-nowrap">
            Meet the 2027 presidential field
          </h2>
          <div className="mt-7">
            <a
              href="#footer"
              className="inline-flex items-center justify-center rounded-full bg-[#008751] px-6 py-3 text-[13px] font-normal text-[#f0f0eb] hover:bg-[#006b3f] transition-colors"
            >
              View all 18 parties
            </a>
          </div>
        </div>

        <div className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRESIDENTIAL_CANDIDATES.map((candidate) => (
            <article key={candidate.name} className="group">
              <a
                href="#footer"
                className="relative block overflow-hidden rounded-lg aspect-[4/4.6] bg-[#1a1a18]"
              >
                <img
                  src={candidate.poster}
                  alt={`${candidate.name} — ${candidate.role}`}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Subtle bottom dark gradient for party badge legibility */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 to-transparent"
                  aria-hidden="true"
                />

                {/* Top-right hover arrow */}
                <span className="absolute top-3.5 right-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f0eb] text-[#008751] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <LuArrowUpRight className="h-4 w-4" />
                </span>

                {/* Center hover play pill */}
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#008751] text-[#f0f0eb] opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 shadow-lg">
                  <IoPlay className="h-5 w-5 translate-x-0.5" />
                </span>

                {/* White party badge bottom-right */}
                <div className="absolute bottom-4 right-4 z-10">
                  <img
                    src={candidate.logo}
                    alt=""
                    className={`${candidate.logoWidth} w-auto object-contain brightness-0 invert`}
                  />
                </div>
              </a>

              <div className="mt-3.5">
                <h3 className="text-[14px] md:text-[15px] font-normal text-[#111110]">
                  {candidate.name}
                </h3>
                <p className="mt-0.5 text-[13px] md:text-[14px] leading-[1.4] text-[#676763]">
                  {candidate.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
