"use client";

import React from "react";
import { IoPlayOutline } from "react-icons/io5";
import { MdHowToVote } from "react-icons/md";
import { LuTag } from "react-icons/lu";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative z-30 min-h-[100svh] w-full flex flex-col items-center justify-start pt-[148px] sm:pt-[160px] md:pt-[16svh] pb-14 md:pb-20 px-5 overflow-visible"
    >
      {/* Full-bleed Hero Background (stays visible on hero, subtly dimmed outside the dotted viewfinder) */}
      <div className="hero-full-backdrop pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/assets/hero/peter-obi-hero.jpg"
          alt="Peter Obi — Vote wisely for a better Nigeria"
          className="hero-bg-img h-full w-full object-cover object-bottom will-change-transform"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#040d1a]/28 via-[#040d1a]/18 to-[#040d1a]/26"
          aria-hidden="true"
        />
      </div>

      {/* Hero Copy & CTAs */}
      <div className="relative z-40 mx-auto flex w-full max-w-[1200px] flex-col items-center text-center pointer-events-none">
        <h1 className="font-serif text-[44px] sm:text-[62px] md:text-[78px] lg:text-[84px] font-normal leading-[1.02] tracking-[-0.02em] text-[#f8f8f5] drop-shadow-sm md:whitespace-nowrap">
          Vote wisely for a better Nigeria
        </h1>

        <p className="mt-4 md:mt-5 max-w-[960px] text-[15px] md:text-[17px] leading-[1.45] text-[#f0f0eb]/95 lg:whitespace-nowrap">
          Where candidate records, manifestos, and PVC guides live. Built for Nigerians, clear on facts.
        </p>

        <div className="pointer-events-auto mt-7 md:mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#footer"
            className="inline-flex items-center justify-center rounded-full bg-[#008751] px-6 py-3 text-[13px] font-normal text-[#f8f8f5] hover:bg-[#006b3f] transition-colors shadow-sm"
          >
            Check your PVC
          </a>
          <a
            href="#storiesSection"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/75 bg-transparent backdrop-blur-xs px-6 py-3 text-[13px] font-normal text-[#f8f8f5] hover:bg-white/15 transition-colors"
          >
            <span>Meet candidates</span>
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
            src="/assets/media/media3-atiku.jpg"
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
            src="/assets/media/media2-tinubu.jpg"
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
            src="/assets/hero/peter-obi-hero.jpg"
            alt=""
            className="h-full w-full object-cover object-bottom brightness-[0.92] contrast-[0.98]"
          />
          <div
            className="pointer-events-none absolute rounded-[10px] border border-dotted border-white/55"
            style={{
              top: "var(--clip-top, 55%)",
              right: "var(--clip-right, 35%)",
              bottom: "var(--clip-bottom, 10%)",
              left: "var(--clip-left, 35%)",
            }}
          />
        </div>

        {/* Draggable dotted frame + PVC / Jan 16, 2027 / Ballot pills */}
        <div
          id="hero-clip-handle"
          className="pointer-events-auto absolute rounded-[10px] border border-dotted border-white/55 cursor-grab active:cursor-grabbing touch-none select-none"
          style={{ zIndex: 5 }}
          title="Drag to inspect another section"
        >
          <div className="hero-frame-pills pointer-events-none absolute bottom-4 right-4 flex items-center gap-2.5">
            <span className="inline-flex items-center rounded-full bg-[#f4f4ef] px-4 py-2 text-[12.5px] text-[#111110] shadow-sm">
              PVC
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4ef] px-4 py-2 text-[12.5px] text-[#111110] shadow-sm">
              <LuTag className="h-3.5 w-3.5 text-[#008751]" />
              <span>Jan 16, 2027</span>
            </span>
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#008751] text-white shadow-sm"
              aria-hidden="true"
            >
              <MdHowToVote className="h-4.5 w-4.5" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
