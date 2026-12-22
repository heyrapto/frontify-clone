"use client";

import React, { useState } from "react";
import { HiArrowRight } from "react-icons/hi2";

const PLATFORM_COL = [
  "Overview",
  "Built with Strata",
  "AI at Strata",
  "Strata MCP",
  "Runbooks",
  "Fleet asset management",
  "Profiles",
  "Integrations",
  "Analytics",
  "Edge and cloud",
  "Security",
  "Pricing",
];

const RESOURCES_COL = [
  "Blog",
  "Guides",
  "Webinars and events",
  "Lab",
  "Success stories",
  "Paradigms",
  "Product news",
  "Developer hub",
  "Support",
];

const PARTNERSHIPS_COL = [
  "Strata for integrators",
  "Become a partner",
  "Partner directory",
];

const STRATA_COL = [
  "About us",
  "Careers",
  "Legal & Privacy",
  "ESG/CSR",
  "Report a concern",
];

const CERTIFICATES = [
  { src: "/assets/certificates/b-corp.svg", alt: "Certified B Corporation" },
  { src: "/assets/certificates/iso.svg", alt: "ISO 27001: 2022" },
  { src: "/assets/certificates/soc2.svg", alt: "SOC 2 TYPE II" },
  { src: "/assets/certificates/hipaa.svg", alt: "HIPAA Compliant" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="bg-[#111110] text-[#f0f0eb] pt-20 md:pt-24 pb-8 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1408px]">
        {/* Top Row: Newsletter + 2x2 Link Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-12">
          {/* Left: Newsletter + Certificates */}
          <div className="flex flex-col justify-between gap-14">
            <div>
              <h2 className="font-sans text-[28px] sm:text-[36px] md:text-[40px] font-normal leading-[1.1] tracking-[-0.025em] text-[#f0f0eb]">
                <span className="block">Field notes,</span>
                <span className="block sm:whitespace-nowrap">
                  straight to your inbox
                </span>
              </h2>

              <form onSubmit={handleSubmit} className="mt-7 max-w-[390px]">
                <div className="flex items-center rounded-md border border-white/25 bg-transparent px-3.5 py-2.5 focus-within:border-white/60 transition-colors">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Your email"
                    aria-label="Your email"
                    className="w-full bg-transparent text-[13px] text-[#f0f0eb] placeholder:text-[#777772] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap pl-3 text-[13px] text-[#f0f0eb] hover:opacity-75 transition-opacity cursor-pointer"
                  >
                    <span>{submitted ? "Subscribed" : "Submit"}</span>
                    <HiArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="mt-2.5 text-[11px] text-[#777772]">
                  By submitting you agree to our{" "}
                  <a href="#footer" className="underline hover:text-[#f0f0eb]">
                    TOS
                  </a>{" "}
                  and{" "}
                  <a href="#footer" className="underline hover:text-[#f0f0eb]">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            </div>

            {/* Certification Badges */}
            <div className="flex flex-wrap items-center gap-5 md:gap-6 pt-4">
              {CERTIFICATES.map((cert) => (
                <img
                  key={cert.alt}
                  src={cert.src}
                  alt={cert.alt}
                  className="h-12 md:h-14 w-auto object-contain opacity-90"
                />
              ))}
            </div>
          </div>

          {/* Right: 2x2 Link Columns */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-12 text-[14px]">
            <div>
              <h3 className="text-[12px] text-[#777772] mb-3.5 font-normal">
                Platform
              </h3>
              <ul className="space-y-2.5">
                {PLATFORM_COL.map((item) => (
                  <li key={item}>
                    <a
                      href="#uploadSection"
                      className="text-[#f0f0eb]/90 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] text-[#777772] mb-3.5 font-normal">
                Resources
              </h3>
              <ul className="space-y-2.5">
                {RESOURCES_COL.map((item) => (
                  <li key={item}>
                    <a
                      href="#storiesSection"
                      className="text-[#f0f0eb]/90 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] text-[#777772] mb-3.5 font-normal">
                Partnerships
              </h3>
              <ul className="space-y-2.5">
                {PARTNERSHIPS_COL.map((item) => (
                  <li key={item}>
                    <a
                      href="#publishSection"
                      className="text-[#f0f0eb]/90 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] text-[#777772] mb-3.5 font-normal">
                Strata
              </h3>
              <ul className="space-y-2.5">
                {STRATA_COL.map((item) => (
                  <li key={item}>
                    <a
                      href="#footer"
                      className="text-[#f0f0eb]/90 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Giant Centered Full-Width Wordmark */}
        <div className="mt-16 md:mt-20 mb-10 flex w-full items-center justify-center gap-[clamp(0.9rem,2.6vw,2.6rem)] select-none text-[#f0f0eb]">
          <svg
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="h-[clamp(3.25rem,11.5vw,9.5rem)] w-auto shrink-0"
          >
            <path d="M5 6.5L19.5 3.5L23 7.5L8.5 10.5L5 6.5Z" fill="currentColor" />
            <path
              d="M5 14L19.5 11L23 15L8.5 18L5 14Z"
              fill="currentColor"
              fillOpacity="0.72"
            />
            <path d="M5 21.5L19.5 18.5L23 22.5L8.5 25.5L5 21.5Z" fill="currentColor" />
          </svg>
          <span className="font-serif text-[clamp(4.5rem,15.5vw,13rem)] font-normal leading-[0.88] tracking-[-0.03em] text-[#f0f0eb]">
            Strata
          </span>
        </div>

        {/* Bottom Legal & Social Bar */}
        <div className="border-t border-white/15 pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px]">
          <div className="flex items-center gap-5 text-[#f0f0eb]">
            <a
              href="#footer"
              className="hover:underline underline-offset-4"
            >
              LinkedIn
            </a>
            <a
              href="#footer"
              className="hover:underline underline-offset-4"
            >
              Instagram
            </a>
            <a
              href="#footer"
              className="hover:underline underline-offset-4"
            >
              YouTube
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[#777772]">
            {[
              "Privacy policy",
              "Cookie policy",
              "Cookie settings",
              "Impressum",
              "Terms of service",
            ].map((link) => (
              <a
                key={link}
                href="#footer"
                className="hover:text-[#f0f0eb] transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="text-[#777772]">© 2027 Strata AG</div>
        </div>
      </div>
    </footer>
  );
}
