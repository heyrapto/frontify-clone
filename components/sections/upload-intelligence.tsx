"use client";

import React from "react";
import { HiChevronRight, HiSparkles } from "react-icons/hi2";
import { LuFolder, LuTag } from "react-icons/lu";

export interface MediaAssetItem {
  id: number;
  src: string;
  rawName: string;
  title: string;
  ext: string;
  folder: string;
  tags: string;
}

export const UPLOAD_MEDIA_ASSETS: MediaAssetItem[] = [
  {
    id: 1,
    src: "/assets/hero/hero.avif",
    rawName: "rosbag-0412",
    title: "Pallet grasp run",
    ext: "MCAP",
    folder: "Pick & Place",
    tags: "arm, gripper, bin ...",
  },
  {
    id: 2,
    src: "/assets/media/media1-leaf.avif",
    rawName: "lidar-run-42",
    title: "Wet dock approach",
    ext: "PCD",
    folder: "Outdoor",
    tags: "rain, lidar, curb ...",
  },
  {
    id: 3,
    src: "/assets/media/media2-grass.avif",
    rawName: "field-4234-5",
    title: "Hill climb test",
    ext: "BAG",
    folder: "Field Ops",
    tags: "rover, slope, mud ...",
  },
  {
    id: 4,
    src: "/assets/media/media3-rose.avif",
    rawName: "cad-rev-6534",
    title: "Wrist joint CAD",
    ext: "STEP",
    folder: "Actuators",
    tags: "torque, joint, wr ...",
  },
  {
    id: 5,
    src: "/assets/media/media5-desert.avif",
    rawName: "sim-65421",
    title: "Desert glare run",
    ext: "USD",
    folder: "Terrain",
    tags: "dust, glare, sand ...",
  },
  {
    id: 6,
    src: "/assets/media/media6-lily.avif",
    rawName: "cam-4298959",
    title: "Stereo depth map",
    ext: "PNG",
    folder: "Vision",
    tags: "depth, stereo, ma ...",
  },
  {
    id: 7,
    src: "/assets/media/media7-hills.avif",
    rawName: "jun-yard-04",
    title: "Yard perimeter",
    ext: "MCAP",
    folder: "Outdoor",
    tags: "grass, patrol, fe ...",
  },
  {
    id: 8,
    src: "/assets/media/media8-future.avif",
    rawName: "spec-rev-04",
    title: "Cell safety spec",
    ext: "PDF",
    folder: "Manuals",
    tags: "wiring, safety, p ...",
  },
];

export function UploadIntelligenceSection() {
  return (
    <section
      id="uploadSection"
      className="relative z-10 w-full bg-[#f0f0eb] pt-14 md:pt-20 pb-16 md:pb-24 px-5"
    >
      <div className="mx-auto max-w-[1160px] flex flex-col items-center">
        {/* Single-line Desktop Heading */}
        <div className="upload-intro text-center max-w-[960px]">
          <h2 className="font-serif text-[32px] sm:text-[46px] md:text-[56px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111110] md:whitespace-nowrap">
            Upload runs, unlock fleet memory
          </h2>
          <p className="mt-4 text-[14px] md:text-[16px] leading-[1.55] text-[#242422]">
            Every capture is tagged, labeled, and structured automatically — a
            knowledge base teams and robots can actually use.
          </p>
        </div>

        {/* Pinned Dropzone + Compact 4x2 Media Grid */}
        <div
          id="mediaboxPin"
          className="upload-stage relative mt-10 md:mt-12 w-full max-w-[740px]"
        >
          <div className="upload-dropzone-frame relative rounded-xl border border-dashed border-[#b9b9b1] bg-[#e9e9e3] px-6 sm:px-10 pt-5 pb-9">
            {/* Breadcrumb bar (fades in once grid fans out) */}
            <div className="upload-breadcrumb flex items-center gap-2 text-[13px] text-[#777772] opacity-0">
              <img
                src="/assets/logos/strata-mark.svg"
                alt=""
                className="h-5 w-5 opacity-45"
              />
              <span className="ml-1">Nobrand</span>
              <HiChevronRight className="h-3.5 w-3.5 text-[#a4a49e]" />
              <span>Telemetry</span>
              <HiChevronRight className="h-3.5 w-3.5 text-[#a4a49e]" />
              <span>Runs</span>
            </div>

            {/* Center drop target marker for floating card stack (160x130 matches initial fan card) */}
            <div
              id="upload-drop-target"
              className="pointer-events-none absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 w-[160px] h-[130px]"
            />

            {/* "Upload files" prompt inside dropzone (fades out as cards fan out) */}
            <div className="upload-files-title pointer-events-none absolute left-1/2 top-[67%] -translate-x-1/2 -translate-y-1/2 font-serif text-[24px] md:text-[28px] font-light text-[#111110]">
              Upload logs
            </div>

            {/* Compact 4x2 Media Grid */}
            <div className="upload-cards-grid relative mt-8 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-8 md:gap-x-11 md:gap-y-9 justify-items-center">
              {UPLOAD_MEDIA_ASSETS.map((item, idx) => (
                <div
                  key={item.id}
                  data-card-index={idx}
                  className="upload-grid-card group flex w-[116px] flex-col items-center will-change-transform"
                  style={{ zIndex: 10 - idx }}
                >
                  <div className="upload-card-thumb relative w-[116px] h-[130px] overflow-hidden rounded-[8px] border border-[#cbcbc5] shadow-[0_6px_18px_rgba(0,0,0,0.08)] bg-[#d7d7d0] transition-transform duration-500 group-hover:rotate-0">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Vertically scrolling label slot (4 states stacked) */}
                  <div className="upload-card-label-window relative mt-2.5 w-full h-9 overflow-hidden opacity-0">
                    <div className="upload-card-label-track flex flex-col">
                      {/* Step 1: Raw filename */}
                      <div className="upload-label-step h-9 flex items-center text-[11.5px] text-[#242422]">
                        <span className="truncate">{item.rawName}</span>
                      </div>

                      {/* Step 2: Folder */}
                      <div className="upload-label-step h-9 flex items-center gap-1.5 text-[11.5px] text-[#242422]">
                        <LuFolder className="h-3.5 w-3.5 shrink-0 text-[#464643]" />
                        <span className="truncate">{item.folder}</span>
                      </div>

                      {/* Step 3: AI Tags */}
                      <div className="upload-label-step h-9 flex items-center gap-1.5 text-[11px] text-[#242422]">
                        <LuTag className="h-3.5 w-3.5 shrink-0 text-[#464643]" />
                        <span className="truncate">{item.tags}</span>
                      </div>

                      {/* Step 4: Clean Title + Format */}
                      <div className="upload-label-step h-9 flex flex-col justify-center text-left leading-tight">
                        <span className="truncate text-[11.5px] font-medium text-[#111110]">
                          {item.title}
                        </span>
                        <span className="text-[10.5px] text-[#777772]">
                          {item.ext}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Metadata Status Bar */}
          <div className="upload-status-bar mt-4 flex items-center justify-center gap-2.5 opacity-0">
            <HiSparkles className="h-5 w-5 text-[#111110]" />
            <div className="relative h-9 flex items-center font-serif text-[26px] md:text-[32px] leading-none tracking-[-0.015em]">
              <span className="status-generating flex items-center gap-2">
                <span className="text-[#111110]">Metadata</span>
                <span className="metadata-shimmer">generating ...</span>
              </span>
              <span className="status-generated absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-[#111110] opacity-0">
                Metadata generated.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
