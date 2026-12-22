"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import { LuPlus } from "react-icons/lu";

const FORMAT_TILES = ["AI", "DOCX", "SVG", "JPEG", "PNG", "GIF", "MP4", "PDF"];

const KIT_TILES = [
  "Design System",
  "Social media kit",
  "Case study library",
  "Onboarding hub",
  "Brand Guideline",
  "Campaign Toolkit",
];

const INTEGRATION_LOGOS = [
  { name: "Figma", src: "/assets/integrations/figma.png" },
  { name: "Getty Images", src: "/assets/integrations/gettyimages.png" },
  { name: "Google", src: "/assets/integrations/google.png" },
  { name: "Okta", src: "/assets/integrations/okta.png" },
  { name: "HubSpot", src: "/assets/integrations/hubspot.png" },
  { name: "Webflow", src: "/assets/integrations/webflow.png" },
  { name: "Adobe Creative Cloud", src: "/assets/integrations/adobe-cc.png" },
  { name: "Sketch", src: "/assets/integrations/sketch.png" },
  { name: "WordPress", src: "/assets/integrations/wordpress.png" },
];

export function EverywhereMarqueeSection() {
  return (
    <section
      id="publishSection"
      className="w-full bg-[#f0f0eb] py-24 md:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[960px] px-5 text-center mb-14 md:mb-16">
        <h2 className="font-serif text-[32px] sm:text-[46px] md:text-[56px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111110] md:whitespace-nowrap">
          Everywhere work happens
        </h2>
        <p className="mt-4 text-[14px] md:text-[16px] leading-[1.55] text-[#242422]">
          One source of truth, connected to everything: your CMS, design tools,
          and every AI agent via MCP and API.
        </p>
        <div className="mt-7">
          <a
            href="#footer"
            className="inline-flex items-center justify-center rounded-full bg-[#111110] px-6 py-3 text-[13px] font-normal text-[#f0f0eb] hover:bg-[#242422] transition-colors"
          >
            Browse integrations
          </a>
        </div>
      </div>

      {/* 3 Marquee Rows */}
      <div className="space-y-4 md:space-y-5">
        {/* Row 1: File Formats */}
        <Marquee
          speed={36}
          direction="left"
          autoFill={true}
          gradient={true}
          gradientColor="#f0f0eb"
          gradientWidth={60}
        >
          {FORMAT_TILES.map((fmt) => (
            <div
              key={fmt}
              className="mx-2.5 flex h-[155px] md:h-[175px] w-[132px] md:w-[152px] items-center justify-center rounded-xl bg-[#e3e3dd] text-[16px] font-normal text-[#111110]"
            >
              {fmt}
            </div>
          ))}
        </Marquee>

        {/* Row 2: Brand Kits */}
        <Marquee
          speed={32}
          direction="right"
          autoFill={true}
          gradient={true}
          gradientColor="#f0f0eb"
          gradientWidth={60}
        >
          {KIT_TILES.map((kit) => (
            <div
              key={kit}
              className="mx-2.5 flex h-[116px] md:h-[126px] min-w-[225px] md:min-w-[255px] flex-col justify-between rounded-xl bg-[#e3e3dd] p-4"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#d2d2cb] text-[#111110]">
                <LuPlus className="h-4 w-4" />
              </span>
              <span className="text-[14px] md:text-[15px] text-[#111110]">
                {kit}
              </span>
            </div>
          ))}
        </Marquee>

        {/* Row 3: Tool Integrations */}
        <Marquee
          speed={38}
          direction="left"
          autoFill={true}
          gradient={true}
          gradientColor="#f0f0eb"
          gradientWidth={60}
        >
          {INTEGRATION_LOGOS.map((app) => (
            <div
              key={app.name}
              className="mx-2.5 flex h-[138px] md:h-[152px] w-[138px] md:w-[152px] items-center justify-center rounded-xl bg-[#e3e3dd] p-8"
            >
              <img
                src={app.src}
                alt={app.name}
                className="h-12 w-12 md:h-14 md:w-14 object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
