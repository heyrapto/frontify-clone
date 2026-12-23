"use client";

import React from "react";
import Marquee from "react-fast-marquee";

const PARTNER_LOGOS = [
  { name: "INEC Nigeria", src: "/assets/logos/ng-inec.svg", height: "h-7 md:h-8" },
  { name: "Channels TV", src: "/assets/logos/ng-channels.svg", height: "h-7 md:h-8" },
  { name: "Arise News", src: "/assets/logos/ng-arise.svg", height: "h-7 md:h-8" },
  { name: "Premium Times", src: "/assets/logos/ng-premium-times.svg", height: "h-7 md:h-8" },
  { name: "The Punch", src: "/assets/logos/ng-punch.svg", height: "h-7 md:h-8" },
  { name: "Yiaga Africa", src: "/assets/logos/ng-yiaga.svg", height: "h-7 md:h-8" },
  { name: "BudgIT Nigeria", src: "/assets/logos/ng-budgit.svg", height: "h-7 md:h-8" },
  { name: "National Orientation Agency", src: "/assets/logos/ng-noa.svg", height: "h-7 md:h-8" },
];

export function PartnerMarquee() {
  return (
    <section
      aria-label="Nigerian civic institutions and newsrooms"
      className="relative z-10 w-full bg-[#f0f0eb] py-16 md:py-24"
    >
      <Marquee
        speed={42}
        gradient={true}
        gradientColor="#f0f0eb"
        gradientWidth={80}
        pauseOnHover={false}
        autoFill={true}
      >
        {PARTNER_LOGOS.map((logo) => (
          <div
            key={logo.name}
            className="mx-10 md:mx-16 flex items-center justify-center opacity-90"
          >
            <img
              src={logo.src}
              alt={logo.name}
              className={`${logo.height} w-auto object-contain`}
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
