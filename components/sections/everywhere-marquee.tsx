"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import { LuPlus } from "react-icons/lu";
import {
  SiAutodesk,
  SiBlender,
  SiDocker,
  SiKubernetes,
  SiNvidia,
  SiPytorch,
  SiPython,
  SiRos,
} from "react-icons/si";

const FORMAT_TILES = ["ROS2", "URDF", "STEP", "MCAP", "ONNX", "PCD", "YAML", "USD"];

const KIT_TILES = [
  "Motion Stack",
  "Field safety kit",
  "Incident logbook",
  "Fleet rollout",
  "Hardware Specs",
  "Cell Calibration",
];

type IntegrationTool =
  | { name: string; kind: "img"; src: string }
  | {
      name: string;
      kind: "icon";
      Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
      color: string;
    };

const INTEGRATION_TOOLS: IntegrationTool[] = [
  { name: "ROS", kind: "icon", Icon: SiRos, color: "#22314E" },
  { name: "NVIDIA Isaac", kind: "icon", Icon: SiNvidia, color: "#76B900" },
  { name: "PyTorch", kind: "icon", Icon: SiPytorch, color: "#EE4C2C" },
  { name: "Autodesk", kind: "icon", Icon: SiAutodesk, color: "#0696D7" },
  { name: "Docker", kind: "icon", Icon: SiDocker, color: "#2496ED" },
  { name: "Google", kind: "img", src: "/assets/integrations/google.png" },
  { name: "Okta", kind: "img", src: "/assets/integrations/okta.png" },
  { name: "Blender", kind: "icon", Icon: SiBlender, color: "#EA7600" },
  { name: "Python", kind: "icon", Icon: SiPython, color: "#3776AB" },
  { name: "Kubernetes", kind: "icon", Icon: SiKubernetes, color: "#326CE5" },
];

export function EverywhereMarqueeSection() {
  return (
    <section
      id="publishSection"
      className="w-full bg-[#f0f0eb] py-20 md:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1040px] px-5 text-center mb-12 md:mb-14">
        <h2 className="font-serif text-[32px] sm:text-[46px] md:text-[56px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111110] md:whitespace-nowrap">
          Everywhere robots work
        </h2>
        <p className="mt-3.5 text-[13px] md:text-[14px] leading-[1.5] text-[#242422] lg:whitespace-nowrap">
          One source of truth, wired into everything: your CAD, sim tools, and
          every onboard agent via MCP and API.
        </p>
        <div className="mt-6">
          <a
            href="#footer"
            className="inline-flex items-center justify-center rounded-full bg-[#111110] px-5.5 py-2.5 text-[12.5px] font-normal text-[#f0f0eb] hover:bg-[#242422] transition-colors"
          >
            Browse integrations
          </a>
        </div>
      </div>

      {/* 3 Marquee Rows */}
      <div className="space-y-3.5 md:space-y-4">
        {/* Row 1: File Formats */}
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

        {/* Row 2: Robotics Kits */}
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
              <span className="inline-flex h-6 w-6 md:h-7 md:w-7 items-center justify-center rounded-full bg-[#d4d4cd] text-[#111110]">
                <LuPlus className="h-3.5 w-3.5" />
              </span>
              <span className="text-[13px] md:text-[13.5px] text-[#111110]">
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
          gradientWidth={40}
        >
          {INTEGRATION_TOOLS.map((tool) => (
            <div
              key={tool.name}
              title={tool.name}
              className="mx-2 flex h-[104px] md:h-[116px] w-[104px] md:w-[116px] items-center justify-center rounded-[6px] bg-[#e6e6e0] p-6 md:p-7"
            >
              {tool.kind === "img" ? (
                <img
                  src={tool.src}
                  alt={tool.name}
                  className="h-10 w-10 md:h-11 md:w-11 object-contain"
                />
              ) : (
                <tool.Icon
                  aria-label={tool.name}
                  className="h-10 w-10 md:h-11 md:w-11"
                  style={{ color: tool.color }}
                />
              )}
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
