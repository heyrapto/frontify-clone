"use client";

import React from "react";
import { IoPlayOutline } from "react-icons/io5";
import { HiSparkles } from "react-icons/hi2";
import { LuTag } from "react-icons/lu";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative z-30 min-h-[100svh] w-full flex flex-col items-center justify-end pb-14 md:pb-20 pt-28 px-5 overflow-visible"
    >
      {/* Full-bleed Hero Background (stays visible on hero, gently zooms/clips as you scroll) */}
      <div className="hero-full-backdrop pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/assets/hero/hero.avif"
          alt="Brand intelligence portrait"
          className="hero-bg-img h-full w-full object-cover object-center will-change-transform"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/25"
          aria-hidden="true"
        />
      </div>

      {/* Hero Copy & CTAs */}
      <div className="relative z-40 mx-auto flex w-full max-w-[1120px] flex-col items-center text-center mb-[36vh] md:mb-[40vh] pointer-events-none">
        <h1 className="font-serif text-[42px] sm:text-[58px] md:text-[74px] font-normal leading-[1.03] tracking-[-0.02em] text-[#f8f8f5] drop-shadow-sm md:whitespace-nowrap">
          Brand intelligence for the AI era
        </h1>

        <p className="mt-4 md:mt-5 max-w-[680px] text-[15px] md:text-[17px] leading-[1.5] text-[#f0f0eb]/95">
          Where your guidelines, assets, and brand knowledge live. Structured
          for humans, readable by AI.
        </p>

        <div className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#footer"
            className="inline-flex items-center justify-center rounded-full bg-[#111110] px-6 py-3 text-[13px] font-normal text-[#f0f0eb] hover:bg-[#242422] transition-colors"
          >
            Book demo
          </a>
          <a
            href="#uploadSection"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/75 bg-black/15 backdrop-blur-xs px-6 py-3 text-[13px] font-normal text-[#f8f8f5] hover:bg-white/15 transition-colors"
          >
            <span>See how it works</span>
            <IoPlayOutline className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Interactive Draggable Dotted Selection Layer */}
      <div
        id="hero-cover-stage"
        className="pointer-events-none absolute inset-0 z-30"
      >
        {/* Full-bleed cropped cover cards clipped directly to the draggable dotted rectangle */}
        <div
          className="hero-clip-box hero-clip-box-3 pointer-events-none absolute inset-0 overflow-hidden opacity-0 will-change-[transform,clip-path,width,height]"
          style={
            {
              zIndex: 1,
              clipPath:
                "inset(var(--clip-top, 55%) var(--clip-right, 35%) var(--clip-bottom, 10%) var(--clip-left, 35%) round 10px)",
            } as React.CSSProperties
          }
        >
          <img
            src="/assets/media/media2-grass.avif"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute rounded-[10px] border-[1.5px] border-dotted border-white/90"
            style={{
              top: "var(--clip-top, 55%)",
              right: "var(--clip-right, 35%)",
              bottom: "var(--clip-bottom, 10%)",
              left: "var(--clip-left, 35%)",
            }}
          />
        </div>

        <div
          className="hero-clip-box hero-clip-box-2 pointer-events-none absolute inset-0 overflow-hidden opacity-0 will-change-[transform,clip-path,width,height]"
          style={
            {
              zIndex: 2,
              clipPath:
                "inset(var(--clip-top, 55%) var(--clip-right, 35%) var(--clip-bottom, 10%) var(--clip-left, 35%) round 10px)",
            } as React.CSSProperties
          }
        >
          <img
            src="/assets/media/media1-leaf.avif"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute rounded-[10px] border-[1.5px] border-dotted border-white/90"
            style={{
              top: "var(--clip-top, 55%)",
              right: "var(--clip-right, 35%)",
              bottom: "var(--clip-bottom, 10%)",
              left: "var(--clip-left, 35%)",
            }}
          />
        </div>

        <div
          className="hero-clip-box hero-clip-box-1 pointer-events-none absolute inset-0 overflow-hidden will-change-[transform,clip-path,width,height]"
          style={
            {
              zIndex: 3,
              clipPath:
                "inset(var(--clip-top, 55%) var(--clip-right, 35%) var(--clip-bottom, 10%) var(--clip-left, 35%) round 10px)",
            } as React.CSSProperties
          }
        >
          <img
            src="/assets/hero/hero.avif"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute rounded-[10px] border-[1.5px] border-dotted border-white/95"
            style={{
              top: "var(--clip-top, 55%)",
              right: "var(--clip-right, 35%)",
              bottom: "var(--clip-bottom, 10%)",
              left: "var(--clip-left, 35%)",
            }}
          />
        </div>

        {/* Draggable dotted frame + PNG / Magic hour / Sparkle pills */}
        <div
          id="hero-clip-handle"
          className="pointer-events-auto absolute rounded-[10px] border border-dotted border-white/95 cursor-grab active:cursor-grabbing touch-none select-none"
          style={{ zIndex: 5 }}
          title="Drag to highlight another area"
        >
          <div className="hero-frame-pills pointer-events-none absolute bottom-3.5 right-3.5 flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#f4f4ef] px-3.5 py-1.5 text-[12px] text-[#111110] shadow-sm">
              PNG
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4ef] px-3.5 py-1.5 text-[12px] text-[#111110] shadow-sm">
              <LuTag className="h-3.5 w-3.5 text-[#464643]" />
              <span>Magic hour</span>
            </span>
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#b60ae3] text-white shadow-sm"
              aria-hidden="true"
            >
              <HiSparkles className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
