"use client";

import React, { useState } from "react";
import { BsPatchCheckFill } from "react-icons/bs";
import { MdOutlineHowToVote } from "react-icons/md";
import { LuPlus, LuSearch, LuSendHorizontal } from "react-icons/lu";

const SIDEBAR_ITEMS = ["Manifestos", "Records", "Polling"];
const CIVIC_PILLARS = ["Economy", "Security", "Education", "Power & Grid"];

export function GuidelinesAssistantSection() {
  const [query, setQuery] = useState("");
  const [demoNotice, setDemoNotice] = useState(false);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoNotice(true);
    setQuery("");
  };

  return (
    <section
      id="guidelinesSection"
      className="relative z-20 w-full bg-[#f0f0eb] pt-5 md:pt-7 pb-12 md:pb-16 px-5 overflow-visible"
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Dual Header (Crossfades on scroll from Voter Guide -> Civic Assistant) */}
        <div className="relative mx-auto max-w-[960px] text-center min-h-[144px] md:min-h-[154px]">
          {/* Phase 1 Header */}
          <div className="guidelines-header-one flex flex-col items-center">
            <h2 className="font-serif text-[32px] sm:text-[42px] md:text-[50px] lg:text-[56px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111110] md:whitespace-nowrap">
              Living, verifiable voter guides
            </h2>
            <p className="mt-2.5 max-w-[720px] text-[14px] md:text-[15.5px] leading-[1.45] text-[#242422]">
              Electoral rules sit beside candidate records so voters and
              observers check facts without switching apps or losing track.
            </p>
            <a
              href="#designSection"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#008751] px-6 py-2.5 text-[13px] font-normal text-[#f0f0eb] hover:bg-[#006b3f] transition-colors"
            >
              See voter guide in action
            </a>
          </div>

          {/* Phase 2 Header */}
          <div className="guidelines-header-two pointer-events-none absolute inset-0 flex flex-col items-center opacity-0">
            <h2 className="font-serif text-[32px] sm:text-[42px] md:text-[50px] lg:text-[56px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111110] md:whitespace-nowrap">
              Ask the ballot guide anything
            </h2>
            <p className="mt-2.5 max-w-[720px] text-[14px] md:text-[15.5px] leading-[1.45] text-[#242422]">
              The civic assistant covers INEC timelines, PVC rules, and
              published party manifestos in clear, non-partisan detail.
            </p>
            <a
              href="#designSection"
              className="pointer-events-auto mt-4 inline-flex items-center justify-center rounded-full bg-[#008751] px-6 py-2.5 text-[13px] font-normal text-[#f0f0eb] hover:bg-[#006b3f] transition-colors"
            >
              Try the civic assistant
            </a>
          </div>
        </div>

        {/* Portal Stage */}
        <div className="relative mt-5 md:mt-6 mx-auto max-w-[1220px]">
          {/* CivicNG Portal Frame (blurs smoothly when Assistant dialog appears) */}
          <div className="guidelines-portal rounded-xl bg-[#e9e9e3] p-5 md:p-6 shadow-[0_8px_36px_rgba(0,0,0,0.04)] will-change-[filter,opacity]">
            <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 lg:gap-11 items-stretch">
              {/* Left Sidebar */}
              <aside className="rounded-lg bg-[#e1e1db] p-4 flex flex-col h-full">
                <div className="px-1 pt-1">
                  <img
                    src="/assets/logos/civicng-logo.svg"
                    alt="CivicNG"
                    className="h-5 w-auto"
                  />
                </div>

                <div className="mt-6 flex items-center gap-3 px-1 text-[#063b24]">
                  <LuSearch className="h-4 w-4" />
                  <MdOutlineHowToVote className="h-4 w-4" />
                </div>

                <div className="mt-6 space-y-2.5">
                  {SIDEBAR_ITEMS.map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-md bg-[#d8d8d1] px-3.5 py-2.5 text-[13px] text-[#111110]"
                    >
                      <span>{item}</span>
                      <LuPlus className="h-3.5 w-3.5 text-[#008751]" />
                    </div>
                  ))}
                </div>
              </aside>

              {/* Main Content Area */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-6 lg:gap-11 items-stretch py-1">
                {/* Left Text & Accordions */}
                <div className="flex flex-col justify-between h-full py-1">
                  <div>
                    <h3 className="font-sans text-[34px] md:text-[40px] font-semibold tracking-[-0.025em] leading-[1.06] text-[#008751]">
                      Civic Charter
                    </h3>
                    <p className="mt-4 max-w-[330px] text-[12.5px] md:text-[13px] leading-[1.55] text-[#063b24]">
                      Every Nigerian deserves clear facts on jobs, power,
                      security, and governance before casting a ballot. Compare
                      candidate pledges across all 36 states and the FCT.
                    </p>

                    <div className="mt-5">
                      <span className="inline-flex items-center justify-center rounded-full bg-[#063b24] px-5 py-2.5 text-[12px] text-[#f0f0eb]">
                        Read Electoral Act
                      </span>
                    </div>
                  </div>

                  <div className="mt-10 lg:mt-0 space-y-2.5 w-full">
                    {CIVIC_PILLARS.map((pillar) => (
                      <div
                        key={pillar}
                        className="flex items-center justify-between rounded-md bg-[#e1e1db] px-4 py-3 text-[13px] text-[#063b24]"
                      >
                        <span>{pillar}</span>
                        <LuPlus className="h-3.5 w-3.5 text-[#008751]" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Civic Drop Slot (receives Card 1 from Ask section) */}
                <div
                  id="guidelines-drop-target"
                  className="relative rounded-md bg-[#e1e1db] h-[360px] sm:h-[420px] lg:h-[515px] w-full overflow-hidden"
                >
                  <img
                    src="/assets/media/drop.jpg"
                    alt="Abuja City Gate and Nigerian Flag"
                    className="guidelines-drop-img h-full w-full object-cover opacity-0"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Civic Assistant Floating Modal (revealed on scroll, conversation animates automatically on scroll) */}
          <div className="assistant-modal-overlay pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 scale-90 will-change-[opacity,transform,filter]">
            <div className="pointer-events-auto relative w-[92%] max-w-[368px] rounded-xl bg-white p-5 shadow-[0_24px_70px_rgba(0,0,0,0.22)] flex flex-col gap-4 border border-[#008751]/15">
              {/* Top Icon + Check PVC CTA */}
              <div className="flex items-start justify-between shrink-0">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#008751] text-white">
                  <BsPatchCheckFill className="h-4 w-4" />
                </div>
                {demoNotice && (
                  <a
                    href="#footer"
                    className="rounded-full bg-[#063b24] px-3.5 py-1.5 text-[11.5px] text-white hover:bg-[#008751] transition-colors"
                  >
                    Check your PVC
                  </a>
                )}
              </div>

              {/* Conversation Body */}
              <div className="relative w-full min-h-[215px] flex flex-col justify-start">
                {/* Welcome message (fades/blurs up out on scroll) */}
                <p className="assistant-welcome absolute inset-x-0 top-0 text-[12.5px] leading-[1.5] text-[#111110]">
                  Hello! Ask me about the Jan 16, 2027 polls, PVC rules, or
                  published candidate manifestos across Nigeria.
                </p>

                {/* Scroll-revealed Q&A */}
                <div className="assistant-convo flex flex-col gap-2.5 pointer-events-none pb-2">
                  <div className="assistant-question self-end max-w-[82%] rounded bg-[#f0f0eb] px-3 py-2 text-[11.5px] leading-[1.4] text-[#111110] opacity-0">
                    What do I need on January 16, 2027 to vote?
                  </div>

                  <div className="assistant-answer text-[11px] leading-[1.45] text-[#111110] space-y-1.5 opacity-0">
                    <p>
                      Bring your original Permanent Voter Card (PVC) to your
                      assigned polling unit:
                    </p>
                    <p>
                      Key INEC guidelines for the 2027 Presidential &amp; NASS
                      polls:
                    </p>
                    <ul className="space-y-1 pl-1">
                      <li>
                        • Accreditation: BVAS fingerprint or facial check at your
                        ward.
                      </li>
                      <li>
                        • Hours: 8:30 AM – 2:30 PM across all 36 states and the
                        FCT.
                      </li>
                      <li>
                        • Threshold: Plurality plus 25% of votes in at least 25
                        states.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Input Box */}
              <form
                onSubmit={handleAsk}
                className="shrink-0 mt-1 rounded-md bg-[#ededeb] p-3 flex items-start justify-between gap-2 h-[64px]"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    demoNotice
                      ? "Check PVC or get election alerts below"
                      : "Ask about PVC, BVAS, or manifestos"
                  }
                  aria-label="Ask the civic assistant"
                  className="w-full bg-transparent text-[12px] text-[#111110] placeholder:text-[#777772] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send query"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#008751] text-white hover:bg-[#006b3f] transition-colors cursor-pointer"
                >
                  <LuSendHorizontal className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
