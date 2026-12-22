"use client";

import React from "react";
import { IoPlay } from "react-icons/io5";
import { LuArrowUpRight } from "react-icons/lu";

interface CustomerStory {
  name: string;
  role: string;
  poster: string;
  logo: string;
  logoWidth: string;
}

const CUSTOMER_STORIES: CustomerStory[] = [
  {
    name: "Matt Boston",
    role: "Creative Director at Everpure",
    poster: "/assets/stories/everpure-poster.png",
    logo: "/assets/stories/everpure-logo.svg",
    logoWidth: "h-4",
  },
  {
    name: "Andre Le Masurier",
    role: "Global Head of Brand and Creative at Skyscanner",
    poster: "/assets/stories/skyscanner-poster.png",
    logo: "/assets/stories/skyscanner-logo.svg",
    logoWidth: "h-4",
  },
  {
    name: "Steve Spencer",
    role: "Head of Global Brand at DAZN",
    poster: "/assets/stories/dazn-poster.webp",
    logo: "/assets/stories/dazn-logo.svg",
    logoWidth: "h-9",
  },
  {
    name: "Rishaad Sacoor",
    role: "Senior Manager Brand Strategy at Kia",
    poster: "/assets/stories/kia-poster.jpg",
    logo: "/assets/stories/kia-logo.svg",
    logoWidth: "h-3.5",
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
            Built for the world’s leading brands
          </h2>
          <div className="mt-7">
            <a
              href="#footer"
              className="inline-flex items-center justify-center rounded-full bg-[#111110] px-6 py-3 text-[13px] font-normal text-[#f0f0eb] hover:bg-[#242422] transition-colors"
            >
              Read customer stories
            </a>
          </div>
        </div>

        <div className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CUSTOMER_STORIES.map((story) => (
            <article key={story.name} className="group">
              <a
                href="#footer"
                className="relative block overflow-hidden rounded-lg aspect-[4/4.6] bg-[#1a1a18]"
              >
                <img
                  src={story.poster}
                  alt={`${story.name} — ${story.role}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Subtle bottom dark gradient for logo legibility */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent"
                  aria-hidden="true"
                />

                {/* Top-right hover arrow */}
                <span className="absolute top-3.5 right-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f0eb] text-[#111110] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <LuArrowUpRight className="h-4 w-4" />
                </span>

                {/* Center hover play pill */}
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#f0f0eb] text-[#111110] opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 shadow-lg">
                  <IoPlay className="h-5 w-5 translate-x-0.5" />
                </span>

                {/* White brand logo bottom-right */}
                <div className="absolute bottom-4 right-4 z-10">
                  <img
                    src={story.logo}
                    alt=""
                    className={`${story.logoWidth} w-auto object-contain brightness-0 invert`}
                  />
                </div>
              </a>

              <div className="mt-3.5">
                <h3 className="text-[14px] md:text-[15px] font-normal text-[#111110]">
                  {story.name}
                </h3>
                <p className="mt-0.5 text-[13px] md:text-[14px] leading-[1.4] text-[#676763]">
                  {story.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
