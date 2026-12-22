"use client";

import React from "react";
import Marquee from "react-fast-marquee";

const PARTNER_LOGOS = [
  { name: "FC Bayern München", src: "/assets/logos/bayern-munchen.svg", height: "h-12 md:h-14" },
  { name: "Uber", src: "/assets/logos/uber.svg", height: "h-8 md:h-9" },
  { name: "Lufthansa", src: "/assets/logos/lufthansa.svg", height: "h-6 md:h-7" },
  { name: "Microsoft", src: "/assets/logos/microsoft.svg", height: "h-7 md:h-8" },
  { name: "Kia", src: "/assets/logos/kia.svg", height: "h-5 md:h-6" },
  { name: "OpenAI", src: "/assets/logos/openai.svg", height: "h-7 md:h-8" },
  { name: "Budweiser", src: "/assets/logos/budweiser.svg", height: "h-8 md:h-9" },
  { name: "Telefónica", src: "/assets/logos/telefonica.svg", height: "h-7 md:h-8" },
];

export function PartnerMarquee() {
  return (
    <section
      aria-label="Trusted by leading brands"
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
