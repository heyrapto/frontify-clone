"use client";

import React, { useState } from "react";
import { HiArrowRight } from "react-icons/hi2";
import { MdHowToVote } from "react-icons/md";
import { LuLink2, LuTrash2 } from "react-icons/lu";

function TemplateMediaLayers({
  alt,
  swapped,
}: {
  alt: string;
  swapped: boolean;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <img
        src="/assets/media/drop.jpg"
        alt={alt}
        className={`template-img-primary h-full w-full object-cover transition-opacity duration-300 ${
          swapped ? "opacity-0" : "opacity-100"
        }`}
      />
      <img
        src="/assets/templates/lily-frame.jpg"
        alt={alt}
        className={`template-img-secondary absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          swapped ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

export function TemplatesVariablesSection() {
  const [swappedImg, setSwappedImg] = useState(false);
  const [swappedHeadline, setSwappedHeadline] = useState(false);
  const [swappedPalette, setSwappedPalette] = useState(false);

  const boxBg = swappedPalette ? "#0b4f32" : "#063b24";
  const btnBg = swappedPalette ? "#15803d" : "#008751";

  return (
    <section
      id="designSection"
      className="relative w-full bg-[#f0f0eb] pt-20 md:pt-28 pb-24 md:pb-32 px-5 overflow-hidden"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Header ABOVE .design-context so it scrolls smoothly UP out of view when .design-context pins */}
        <div className="mx-auto max-w-[880px] text-center">
          <h2 className="font-serif text-[32px] sm:text-[46px] md:text-[56px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111110] md:whitespace-nowrap">
            Review, compare, and share
          </h2>
          <p className="mt-4 text-[14px] md:text-[16px] leading-[1.55] text-[#242422]">
            Turn verified ward, state, and candidate briefs into clean civic
            cards your community can read and share.
          </p>
          <div className="mt-7">
            <a
              href="#publishSection"
              className="inline-flex items-center justify-center rounded-full bg-[#008751] px-6 py-3 text-[13px] font-normal text-[#f0f0eb] hover:bg-[#006b3f] transition-colors"
            >
              Explore voter cards
            </a>
          </div>
        </div>

        {/* Pinned Interactive Drop + Cut-Reveal Stage */}
        <div className="design-context relative mt-14 md:mt-16 min-h-[540px] md:min-h-[600px] flex flex-col items-center justify-end pt-10">
          {/* Phase 1: Nigeria Voter's Card (PVC) dropping into Ballot Box */}
          <div className="design-figma-item absolute top-2 left-1/2 -translate-x-1/2 z-20 w-[138px] md:w-[158px] will-change-transform">
            <img
              src="/assets/templates/pvc-card.svg"
              alt="Nigerian Permanent Voter Card (PVC)"
              className="w-full h-auto drop-shadow-md"
            />
          </div>

          <div className="design-drop-zone pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[88%] max-w-[680px] h-[340px] md:h-[385px] rounded-2xl border-2 border-[#008751]/35 bg-[#e6ebe5] shadow-[inset_0_2px_20px_rgba(0,135,81,0.06)] flex flex-col items-center justify-between pt-6 pb-12 overflow-hidden">
            {/* Ballot Box Slot */}
            <div className="flex flex-col items-center gap-2">
              <div className="h-3.5 w-48 md:w-56 rounded-full bg-[#111110] ring-4 ring-[#008751]/20 shadow-inner" />
              <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#008751] font-medium">
                Ballot Slot
              </span>
            </div>

            <div className="design-drop-label flex flex-col items-center gap-3 text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#008751] text-white shadow-sm">
                <MdHowToVote className="h-6 w-6" />
              </span>
              <span className="font-serif text-[26px] md:text-[32px] font-light text-[#111110]">
                Cast into ballot box
              </span>
            </div>

            {/* Bottom Nigeria Green-White-Green Stripe */}
            <div className="w-full max-w-[260px] h-1.5 rounded-full overflow-hidden flex opacity-80">
              <span className="flex-1 bg-[#008751]" />
              <span className="flex-1 bg-white" />
              <span className="flex-1 bg-[#008751]" />
            </div>
          </div>

          {/* Phase 2 & 3: Cut-Wipe Revealed Cards + Floating Civic Inspector */}
          <div className="design-area relative z-10 w-full max-w-[1140px] grid grid-cols-1 lg:grid-cols-[1fr_255px] gap-6 items-center will-change-[clip-path,transform]">
            {/* 4 Responsive Civic Cards */}
            <div className="grid grid-cols-1 md:grid-cols-[215px_325px] xl:grid-cols-[225px_345px_195px] gap-5 xl:gap-6 items-start justify-center">
              {/* Card 1: Tall Vertical Poster */}
              <div className="design-area-card rounded-md border border-[#deded7] bg-[#f4f4ef] p-3.5 shadow-[0_6px_22px_rgba(0,0,0,0.03)] will-change-transform">
                <div className="overflow-hidden rounded-xl aspect-[1.15/1]">
                  <TemplateMediaLayers
                    alt="Nigerian civic landmark visual"
                    swapped={swappedImg}
                  />
                </div>

                <div
                  className="mt-3 relative rounded-xl p-4 min-h-[195px] flex flex-col justify-between text-[#f0f0eb] transition-colors duration-300"
                  style={{ backgroundColor: boxBg }}
                >
                  <div className="font-serif text-[26px] leading-[1.08] tracking-[-0.015em]">
                    {swappedHeadline ? (
                      <>
                        Better
                        <br />
                        Nigeria
                      </>
                    ) : (
                      <>
                        One
                        <br />
                        Nigeria
                      </>
                    )}
                  </div>

                  <div className="flex items-end justify-between pt-8">
                    <span className="font-serif text-[16px] tracking-[-0.02em] text-[#f0f0eb]">
                      civicng<sup className="text-[9px]">27</sup>
                    </span>
                  </div>

                  <div className="absolute bottom-0 right-0 rounded-tl-xl bg-[#f4f4ef] pl-2.5 pt-2.5">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors duration-300"
                      style={{ backgroundColor: btnBg }}
                    >
                      <HiArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Middle Column: Horizontal Card + Wide Banner */}
              <div className="flex flex-col gap-5">
                <div className="design-area-card rounded-md border border-[#deded7] bg-[#f4f4ef] p-3.5 shadow-[0_6px_22px_rgba(0,0,0,0.03)] will-change-transform">
                  <div
                    className="relative rounded-xl p-4 min-h-[168px] flex flex-col justify-between text-[#f0f0eb] transition-colors duration-300"
                    style={{ backgroundColor: boxBg }}
                  >
                    <div className="font-serif text-[24px] leading-[1.08] tracking-[-0.015em] pr-24">
                      {swappedHeadline ? (
                        <>
                          Better
                          <br />
                          Nigeria
                        </>
                      ) : (
                        <>
                          One
                          <br />
                          Nigeria
                        </>
                      )}
                    </div>

                    <div className="pt-6">
                      <span className="font-serif text-[15px] tracking-[-0.02em] text-[#f0f0eb]">
                        civicng<sup className="text-[9px]">27</sup>
                      </span>
                    </div>

                    <div className="absolute top-0 right-0 w-[108px] h-[108px] rounded-bl-xl bg-[#f4f4ef] pl-2.5 pb-2.5">
                      <div className="h-full w-full overflow-hidden rounded-lg">
                        <TemplateMediaLayers
                          alt="Abuja civic visual"
                          swapped={swappedImg}
                        />
                      </div>
                    </div>

                    <div className="absolute bottom-0 right-0 rounded-tl-xl bg-[#f4f4ef] pl-2.5 pt-2.5">
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors duration-300"
                        style={{ backgroundColor: btnBg }}
                      >
                        <HiArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="design-area-card rounded-md border border-[#deded7] bg-[#f4f4ef] p-3 shadow-[0_6px_22px_rgba(0,0,0,0.03)] will-change-transform">
                  <div className="flex items-stretch gap-2.5">
                    <div className="w-[74px] shrink-0 overflow-hidden rounded-lg">
                      <TemplateMediaLayers
                        alt="Civic banner visual"
                        swapped={swappedImg}
                      />
                    </div>
                    <div
                      className="relative flex-1 rounded-xl p-3.5 flex items-center justify-between text-[#f0f0eb] min-h-[82px] transition-colors duration-300"
                      style={{ backgroundColor: boxBg }}
                    >
                      <div className="font-serif text-[21px] leading-[1.08] tracking-[-0.015em]">
                        {swappedHeadline ? (
                          <>
                            Better
                            <br />
                            Nigeria
                          </>
                        ) : (
                          <>
                            One
                            <br />
                            Nigeria
                          </>
                        )}
                      </div>
                      <span className="self-start font-serif text-[13px] text-[#f0f0eb]">
                        civicng<sup className="text-[8px]">27</sup>
                      </span>

                      <div className="absolute -bottom-1 -right-1 rounded-tl-xl bg-[#f4f4ef] pl-2 pt-2">
                        <span
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white transition-colors duration-300"
                          style={{ backgroundColor: btnBg }}
                        >
                          <HiArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Peek Card 4 */}
              <div className="design-area-card hidden xl:block rounded-md border border-[#deded7] bg-[#f4f4ef] p-3.5 shadow-[0_6px_22px_rgba(0,0,0,0.03)] overflow-hidden will-change-transform">
                <div
                  className="relative rounded-xl p-4 min-h-[245px] flex flex-col justify-between text-[#f0f0eb] transition-colors duration-300"
                  style={{ backgroundColor: boxBg }}
                >
                  <div className="mt-24 font-serif text-[23px] leading-[1.08]">
                    {swappedHeadline ? (
                      <>
                        Better
                        <br />
                        Nigeria
                      </>
                    ) : (
                      <>
                        One
                        <br />
                        Nigeria
                      </>
                    )}
                  </div>
                  <span className="font-serif text-[14px]">
                    civicng<sup className="text-[8px]">27</sup>
                  </span>
                  <div className="absolute top-0 right-0 w-[96px] h-[96px] rounded-bl-xl bg-[#f4f4ef] pl-2.5 pb-2.5">
                    <div className="h-full w-full overflow-hidden rounded-lg">
                      <TemplateMediaLayers
                        alt="Peek civic visual"
                        swapped={swappedImg}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Civic Options Panel (enters AFTER the cut reveal) */}
            <aside className="design-area-sidebar hidden lg:block w-[255px] rounded-2xl bg-white p-4 shadow-[0_18px_50px_rgba(0,0,0,0.1)] border border-black/5 will-change-[transform,opacity,filter]">
              <div className="text-[12.5px] font-medium text-[#111110] mb-3.5">
                Civic Options
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setSwappedPalette((v) => !v)}
                  className="design-config w-full text-left rounded-lg border border-black/10 hover:border-[#008751] p-2.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#242422] mb-2">
                    <span>Party, State, Ward</span>
                    <span className="flex items-center gap-1.5 text-[#5c5c58]">
                      <LuLink2 className="h-3 w-3 text-[#008751]" />
                      <span className="text-[#008751]">37</span>
                      <LuTrash2 className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="h-6 w-full rounded bg-[#f0f0eb] border border-black/10 flex overflow-hidden">
                    <span className="w-1/3 bg-[#008751]" />
                    <span className="w-1/3 bg-white" />
                    <span className="w-1/3 bg-[#008751]" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSwappedPalette((v) => !v)}
                  className="design-config w-full text-left rounded-lg border border-black/10 hover:border-[#008751] p-2.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#242422] mb-2">
                    <span>Action</span>
                    <span className="flex items-center gap-1.5 text-[#5c5c58]">
                      <LuLink2 className="h-3 w-3 text-[#008751]" />
                      <span className="text-[#008751]">4</span>
                      <LuTrash2 className="h-3 w-3" />
                    </span>
                  </div>
                  <div
                    className="h-6 w-full rounded transition-colors"
                    style={{ backgroundColor: btnBg }}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setSwappedPalette((v) => !v)}
                  className="design-config w-full text-left rounded-lg border border-black/10 hover:border-[#008751] p-2.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#111110] mb-2">
                    <span>Card</span>
                    <span className="flex items-center gap-1.5 text-[#5c5c58]">
                      <LuLink2 className="h-3 w-3 text-[#008751]" />
                      <span className="text-[#008751]">4</span>
                      <LuTrash2 className="h-3 w-3" />
                    </span>
                  </div>
                  <div
                    className="h-6 w-full rounded transition-colors"
                    style={{ backgroundColor: boxBg }}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setSwappedHeadline((v) => !v)}
                  className="design-config w-full text-left rounded-lg border border-black/10 hover:border-[#008751] p-2.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#242422] mb-2">
                    <span>Pledge</span>
                    <span className="flex items-center gap-1.5 text-[#5c5c58]">
                      <LuLink2 className="h-3 w-3 text-[#008751]" />
                      <span className="text-[#008751]">4</span>
                      <LuTrash2 className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="rounded bg-[#f8f8f5] py-1.5 text-center text-[11px] text-[#111110] border border-black/5">
                    {swappedHeadline ? "Better Nigeria" : "One Nigeria"}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSwappedImg((v) => !v)}
                  className="design-config design-config-img-btn w-full text-left rounded-lg border border-black/10 hover:border-[#008751] p-2.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#242422] mb-2">
                    <span>Landmark</span>
                    <span className="flex items-center gap-1.5 text-[#5c5c58]">
                      <LuLink2 className="h-3 w-3 text-[#008751]" />
                      <span className="text-[#008751]">4</span>
                      <LuTrash2 className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="mx-auto h-16 w-16 overflow-hidden rounded bg-[#d7d7d0]">
                    <TemplateMediaLayers
                      alt="Variable landmark preview"
                      swapped={swappedImg}
                    />
                  </div>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
