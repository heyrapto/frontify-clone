"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import { LuPlus } from "react-icons/lu";
import {
  MdHowToVote,
  MdLocationOn,
  MdOutlineVerifiedUser,
} from "react-icons/md";
import {
  SiGoogle,
  SiWhatsapp,
  SiX,
  SiYoutube,
} from "react-icons/si";
import { HiOutlineDocumentCheck, HiOutlineNewspaper, HiOutlineTv } from "react-icons/hi2";

const FORMAT_TILES = ["PVC", "BVAS", "IReV", "EC8A", "PDF", "CSV", "JSON", "ACT"];

const KIT_TILES = [
  "Polling Unit Finder",
  "PVC Status Check",
  "Candidate Manifestos",
  "Electoral Act 2022",
  "Ward & LGA Map",
  "Election Day Guide",
];

type CivicChannel = {
  name: string;
  Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
};

const CIVIC_CHANNELS: CivicChannel[] = [
  { name: "INEC Portal", Icon: MdHowToVote, color: "#008751" },
  { name: "IReV Results", Icon: MdOutlineVerifiedUser, color: "#063b24" },
  { name: "Polling Locator", Icon: MdLocationOn, color: "#008751" },
  { name: "WhatsApp Alerts", Icon: SiWhatsapp, color: "#008751" },
  { name: "Channels & Arise", Icon: HiOutlineTv, color: "#111110" },
  { name: "X Civic Desk", Icon: SiX, color: "#111110" },
  { name: "YouTube Debates", Icon: SiYoutube, color: "#063b24" },
  { name: "Print Press", Icon: HiOutlineNewspaper, color: "#111110" },
  { name: "EC8A Verify", Icon: HiOutlineDocumentCheck, color: "#008751" },
  { name: "Google Civic", Icon: SiGoogle, color: "#063b24" },
];

export function EverywhereMarqueeSection() {
  return (
    <section
      id="publishSection"
      className="w-full bg-[#f0f0eb] py-20 md:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1040px] px-5 text-center mb-12 md:mb-14">
        <h2 className="font-serif text-[32px] sm:text-[46px] md:text-[56px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111110] md:whitespace-nowrap">
          Everywhere Nigerians vote
        </h2>
        <p className="mt-3.5 text-[13px] md:text-[14px] leading-[1.5] text-[#242422] lg:whitespace-nowrap">
          One civic source of truth, wired into your polling unit, newsrooms,
          and community channels across all 774 LGAs.
        </p>
        <div className="mt-6">
          <a
            href="#footer"
            className="inline-flex items-center justify-center rounded-full bg-[#008751] px-5.5 py-2.5 text-[12.5px] font-normal text-[#f0f0eb] hover:bg-[#006b3f] transition-colors"
          >
            Browse voter tools
          </a>
        </div>
      </div>

      {/* 3 Marquee Rows */}
      <div className="space-y-3.5 md:space-y-4">
        {/* Row 1: Election Formats */}
        <Marquee
          speed={36}
          direction="left"
          autoFill={true}
          gradient={true}
          gradientColor="#f0f0eb"
          gradientWidth={40}
        >
          {FORMAT_TILES.map((fmt) => (
            <div
              key={fmt}
              className="mx-2 flex h-[132px] md:h-[148px] w-[96px] md:w-[108px] items-center justify-center rounded-[6px] bg-[#e6e6e0] text-[13px] md:text-[14px] font-normal text-[#111110]"
            >
              {fmt}
            </div>
          ))}
        </Marquee>

        {/* Row 2: Voter Toolkits */}
        <Marquee
          speed={32}
          direction="right"
          autoFill={true}
          gradient={true}
          gradientColor="#f0f0eb"
          gradientWidth={40}
        >
          {KIT_TILES.map((kit) => (
            <div
              key={kit}
              className="mx-2 flex h-[102px] md:h-[114px] min-w-[192px] md:min-w-[214px] flex-col justify-between rounded-[6px] bg-[#e6e6e0] p-3.5 md:p-4"
            >
              <span className="inline-flex h-6 w-6 md:h-7 md:w-7 items-center justify-center rounded-full bg-[#008751]/12 text-[#008751]">
                <LuPlus className="h-3.5 w-3.5" />
              </span>
              <span className="text-[13px] md:text-[13.5px] text-[#111110]">
                {kit}
              </span>
            </div>
          ))}
        </Marquee>

        {/* Row 3: Nigerian Civic & Media Channels */}
        <Marquee
          speed={38}
          direction="left"
          autoFill={true}
          gradient={true}
          gradientColor="#f0f0eb"
          gradientWidth={40}
        >
          {CIVIC_CHANNELS.map((channel) => (
            <div
              key={channel.name}
              title={channel.name}
              className="mx-2 flex h-[104px] md:h-[116px] w-[104px] md:w-[116px] items-center justify-center rounded-[6px] bg-[#e6e6e0] p-6 md:p-7"
            >
              <channel.Icon
                aria-label={channel.name}
                className="h-10 w-10 md:h-11 md:w-11"
                style={{ color: channel.color }}
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
