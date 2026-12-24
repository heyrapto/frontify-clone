"use client";

import React, { useEffect, useRef, useState } from "react";
import { HiChevronDown } from "react-icons/hi2";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

type MenuKey = "platform" | "customers" | "partnerships" | "resources";

const MENU_ORDER: MenuKey[] = [
  "platform",
  "customers",
  "partnerships",
  "resources",
];

const PLATFORM_LINKS = [
  {
    title: "Candidate Profiles",
    desc: "Compare 2027 presidential tickets",
  },
  {
    title: "Voter Assistant",
    desc: "Verified answers on rules and records",
  },
  {
    title: "Civic Charter",
    desc: "One home for Electoral Act rules",
  },
  {
    title: "Civic Cards",
    desc: "Create and share ward election briefs",
  },
  {
    title: "Polling Map",
    desc: "Coverage across 774 LGAs and FCT",
  },
  {
    title: "INEC Portals",
    desc: "Connect to PVC, BVAS, and IReV tools",
  },
];

const PARTNERSHIP_LINKS = [
  {
    title: "NaijaVote for Observers",
    desc: "Track polling units and log ward results.",
  },
  {
    title: "Join as a monitor",
    desc: "Get accredited for peaceful poll tracking",
  },
  {
    title: "Civic directory",
    desc: "Browse Nigerian media and observer groups",
  },
];

const RESOURCE_LINKS_LEFT = [
  { title: "Briefings", desc: "Read the latest 2027 election updates" },
  {
    title: "Town halls & debates",
    desc: "Follow candidate forums across Nigeria",
  },
  { title: "PVC Guides", desc: "Step-by-step registration and pickup" },
  {
    title: "2027 Timeline",
    desc: "Key INEC dates toward January 16, 2027",
  },
  {
    title: "Ward Check",
    badge: "New",
    desc: "Verify your polling unit before election day",
  },
];

const RESOURCE_LINKS_RIGHT = [
  { title: "Voter FAQ", desc: "Clear answers on accreditation and voting" },
  { title: "Civic helpline", desc: "Report issues or reach verified desks" },
];

export function Navbar() {
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [slideDir, setSlideDir] = useState<"open" | "left" | "right">("open");
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("EN");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const langCloseTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
        setLangOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      clearTimers();
      if (langCloseTimerRef.current) {
        window.clearTimeout(langCloseTimerRef.current);
      }
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const switchMenu = (key: MenuKey) => {
    setLangOpen(false);
    setActiveMenu((prev) => {
      if (!prev) {
        setSlideDir("open");
      } else if (prev !== key) {
        const prevIdx = MENU_ORDER.indexOf(prev);
        const nextIdx = MENU_ORDER.indexOf(key);
        setSlideDir(nextIdx > prevIdx ? "right" : "left");
      }
      return key;
    });
  };

  const handleTriggerEnter = (key: MenuKey) => {
    clearTimers();
    if (activeMenu) {
      // Already open: switch immediately and smoothly
      switchMenu(key);
    } else {
      hoverTimerRef.current = window.setTimeout(() => {
        switchMenu(key);
      }, 80);
    }
  };

  const handleHeaderLeave = () => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 180);
  };

  const handleHeaderEnter = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const animClass =
    slideDir === "right"
      ? "nav-panel-right"
      : slideDir === "left"
      ? "nav-panel-left"
      : "nav-panel-open";

  return (
    <>
      {/* Constant frosted backdrop that stays steady while switching menus */}
      <div
        className={`fixed inset-0 z-40 bg-black/25 backdrop-blur-md transition-opacity duration-200 ${
          activeMenu
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setActiveMenu(null)}
        aria-hidden="true"
      />

      <header
        ref={navRef}
        onMouseEnter={handleHeaderEnter}
        onMouseLeave={handleHeaderLeave}
        className="fixed top-3 left-3 right-3 md:top-3.5 md:left-4 md:right-4 z-50"
      >
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between rounded-[11px] bg-[#f0f0eb]/76 backdrop-blur-xl border border-black/10 px-3.5 md:px-4.5 py-2 shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
        >
          {/* Left brand & hoverable nav triggers */}
          <div className="flex items-center gap-2 lg:gap-4 shrink-0">
            <a
              href="#top"
              onMouseEnter={() => {
                clearTimers();
                setActiveMenu(null);
              }}
              className="flex shrink-0 items-center justify-center p-1 mr-1 lg:mr-2 rounded-lg hover:opacity-80 transition-opacity"
              aria-label="NaijaVote Home"
            >
              <img
                src="/assets/logos/strata-mark.svg"
                alt="NaijaVote"
                className="h-5.5 w-5.5 shrink-0"
              />
            </a>

            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
              {(
                [
                  { key: "platform", label: "Candidates" },
                  { key: "customers", label: "Ballot 2027" },
                  { key: "partnerships", label: "Observers" },
                  { key: "resources", label: "Voter Guide" },
                ] as const
              ).map((item) => {
                const isOpen = activeMenu === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onMouseEnter={() => handleTriggerEnter(item.key)}
                    onClick={() =>
                      isOpen ? setActiveMenu(null) : switchMenu(item.key)
                    }
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-normal tracking-[-0.01em] transition-colors cursor-pointer ${
                      isOpen
                        ? "bg-[#e1e1db] text-[#111110]"
                        : "text-[#111110] hover:bg-black/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    <HiChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right actions */}
          <div
            className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 shrink-0"
            onMouseEnter={() => {
              if (activeMenu) {
                closeTimerRef.current = window.setTimeout(() => {
                  setActiveMenu(null);
                }, 140);
              }
            }}
          >
            <a
              href="#uploadSection"
              className="text-[12.5px] text-[#111110] hover:opacity-70 transition-opacity px-2 py-1"
            >
              2027 Polls
            </a>

            <div
              className="relative"
              onMouseEnter={() => {
                if (langCloseTimerRef.current) {
                  window.clearTimeout(langCloseTimerRef.current);
                }
                setActiveMenu(null);
                setLangOpen(true);
              }}
              onMouseLeave={() => {
                langCloseTimerRef.current = window.setTimeout(() => {
                  setLangOpen(false);
                }, 160);
              }}
            >
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-[12.5px] text-[#111110] hover:opacity-70 transition-opacity px-2 py-1 cursor-pointer"
              >
                <span>{selectedLang}</span>
                <HiChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2.5 w-36 rounded-xl bg-[#f4f4ef] border border-black/10 p-1.5 shadow-xl">
                  {[
                    { code: "EN", name: "English" },
                    { code: "PCM", name: "Pidgin" },
                    { code: "HA", name: "Hausa" },
                    { code: "YO", name: "Yorùbá" },
                    { code: "IG", name: "Igbo" },
                  ].map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setSelectedLang(lang.code);
                        setLangOpen(false);
                      }}
                      className="w-full text-left rounded-lg px-3 py-1.5 text-[13px] text-[#111110] hover:bg-black/5 transition-colors cursor-pointer"
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#footer"
              className="inline-flex items-center justify-center rounded-full border border-[#111110]/60 px-4 py-1.5 text-[12.5px] text-[#111110] hover:bg-black/5 transition-colors"
            >
              Check PVC
            </a>
            <a
              href="#footer"
              className="inline-flex items-center justify-center rounded-full bg-[#008751] px-4.5 py-1.5 text-[12.5px] text-[#f0f0eb] hover:bg-[#006b3f] transition-colors"
            >
              Get Alerts
            </a>
          </div>

          {/* Mobile / Tablet menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex shrink-0 items-center justify-center rounded-full p-2 text-[#111110] hover:bg-black/5 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? (
              <HiOutlineX className="h-5 w-5" />
            ) : (
              <HiOutlineMenu className="h-5 w-5" />
            )}
          </button>
        </nav>

        {/* Single persistent Megamenu shell whose inner content transitions smoothly */}
        <div
          className={`hidden lg:block overflow-hidden transition-all duration-200 ease-out ${
            activeMenu
              ? "mt-2.5 opacity-100 translate-y-0 pointer-events-auto"
              : "mt-0 opacity-0 -translate-y-1 pointer-events-none h-0"
          }`}
        >
          {activeMenu && (
            <div className="rounded-2xl bg-[#f4f4ef] border border-black/10 p-7 shadow-[0_24px_64px_rgba(0,0,0,0.2)] transition-[height] duration-250 ease-out">
              <div key={activeMenu} className={animClass}>
                {activeMenu === "platform" && (
                  <div className="grid grid-cols-[1.05fr_1.6fr_0.95fr] gap-8 min-h-[340px]">
                    <div className="flex flex-col justify-between border-r border-black/10 pr-6">
                      <div>
                        <p className="text-[12px] text-[#777772] mb-4">
                          2027 Election Hub
                        </p>
                        <h3 className="font-serif text-[32px] leading-[1.1] text-[#111110] mb-3">
                          Explore NaijaVote
                        </h3>
                        <p className="text-[13px] leading-[1.55] text-[#464643]">
                          Everything voters need to compare candidates and
                          verify facts — in one civic platform.
                        </p>
                      </div>
                      <div className="pt-6">
                        <a
                          href="#uploadSection"
                          onClick={() => setActiveMenu(null)}
                          className="inline-flex items-center justify-center rounded-full bg-[#008751] px-5 py-2.5 text-[13px] text-[#f0f0eb] hover:bg-[#006b3f] transition-colors"
                        >
                          Election overview
                        </a>
                      </div>
                    </div>

                    <div className="px-2">
                      <p className="text-[12px] text-[#777772] mb-4">
                        Capabilities
                      </p>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                        {PLATFORM_LINKS.map((item) => (
                          <a
                            key={item.title}
                            href="#guidelinesSection"
                            onClick={() => setActiveMenu(null)}
                            className="group block rounded-lg p-1.5 -m-1.5 hover:bg-black/5 transition-colors"
                          >
                            <div className="text-[15px] font-medium text-[#111110] group-hover:underline">
                              {item.title}
                            </div>
                            <div className="text-[12px] text-[#676763] mt-0.5 leading-[1.4]">
                              {item.desc}
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[12px] text-[#777772] mb-4">
                        Featured
                      </p>
                      <a
                        href="#guidelinesSection"
                        onClick={() => setActiveMenu(null)}
                        className="block rounded-xl bg-[#111110] p-3 text-[#f0f0eb] hover:opacity-95 transition-opacity"
                      >
                        <div className="overflow-hidden rounded-lg aspect-[16/10] bg-[#1c1c1a]">
                          <img
                            src="/assets/nav/platform-featured.jpg"
                            alt="2027 Presidential Ballot Guide"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="mt-3 text-[14px] font-medium">
                          Jan 16, 2027 Polls
                        </div>
                        <p className="mt-1 text-[12px] text-[#a4a49e] line-clamp-2">
                          Compare verified manifestos, constitutional rules, and
                          polling requirements across all 36 states and the FCT.
                        </p>
                      </a>
                    </div>
                  </div>
                )}

                {activeMenu === "customers" && (
                  <div className="grid grid-cols-[1fr_1.15fr] gap-8 min-h-[340px]">
                    <div className="pr-6">
                      <p className="text-[12px] text-[#777772] mb-5">
                        Presidential Field
                      </p>
                      <div className="space-y-6">
                        <a
                          href="#storiesSection"
                          onClick={() => setActiveMenu(null)}
                          className="block group"
                        >
                          <h3 className="font-serif text-[32px] leading-[1.1] text-[#111110] group-hover:opacity-75 transition-opacity">
                            2027 Candidates
                          </h3>
                          <p className="text-[13px] text-[#464643] mt-1">
                            Explore verified tickets and party platforms.
                          </p>
                        </a>
                        <a
                          href="#storiesSection"
                          onClick={() => setActiveMenu(null)}
                          className="block group"
                        >
                          <h3 className="font-serif text-[32px] leading-[1.1] text-[#777772] group-hover:text-[#111110] transition-colors">
                            18 Registered Parties
                          </h3>
                          <p className="text-[13px] text-[#676763] mt-1">
                            Read INEC-cleared candidate profiles side by side.
                          </p>
                        </a>
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-xl bg-[#111110] max-h-[340px]">
                      <img
                        src="/assets/nav/customers-featured.jpg"
                        alt="Nigeria 2027 Presidential Election Showcase"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                )}

                {activeMenu === "partnerships" && (
                  <div className="grid grid-cols-[1.05fr_1.45fr_0.95fr] gap-8 min-h-[340px]">
                    <div className="flex flex-col justify-between border-r border-black/10 pr-6">
                      <div>
                        <p className="text-[12px] text-[#777772] mb-4">
                          Observers
                        </p>
                        <h3 className="font-serif text-[32px] leading-[1.1] text-[#111110] mb-3">
                          Protect every ballot
                        </h3>
                        <p className="text-[13px] leading-[1.55] text-[#464643]">
                          Accredited citizen observers, civil society desks, and
                          newsrooms share verified polling updates nationwide.
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 pt-6">
                        <a
                          href="#footer"
                          onClick={() => setActiveMenu(null)}
                          className="inline-flex items-center justify-center rounded-full bg-[#008751] px-4.5 py-2 text-[13px] text-[#f0f0eb] hover:bg-[#006b3f] transition-colors"
                        >
                          Join as observer
                        </a>
                        <a
                          href="#footer"
                          onClick={() => setActiveMenu(null)}
                          className="inline-flex items-center justify-center rounded-full border border-[#111110]/70 px-4.5 py-2 text-[13px] text-[#111110] hover:bg-black/5 transition-colors"
                        >
                          Find polling unit
                        </a>
                      </div>
                    </div>

                    <div className="px-2">
                      <p className="text-[12px] text-[#777772] mb-4">Explore</p>
                      <div className="space-y-5">
                        {PARTNERSHIP_LINKS.map((item) => (
                          <a
                            key={item.title}
                            href="#footer"
                            onClick={() => setActiveMenu(null)}
                            className="group block rounded-lg p-1.5 -m-1.5 hover:bg-black/5 transition-colors"
                          >
                            <div className="text-[15px] font-medium text-[#111110] group-hover:underline">
                              {item.title}
                            </div>
                            <div className="text-[12px] text-[#676763] mt-0.5">
                              {item.desc}
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[12px] text-[#777772] mb-4">
                        Featured
                      </p>
                      <a
                        href="#storiesSection"
                        onClick={() => setActiveMenu(null)}
                        className="block rounded-xl bg-[#111110] p-3 text-[#f0f0eb] hover:opacity-95 transition-opacity"
                      >
                        <div className="overflow-hidden rounded-lg aspect-[16/10] bg-[#1c1c1a]">
                          <img
                            src="/assets/nav/partnerships-featured.jpg"
                            alt="National Assembly Abuja civic monitoring"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="mt-3 text-[13px] font-medium truncate">
                          How citizens verify EC8A results in 2027...
                        </div>
                        <p className="mt-1 text-[12px] text-[#a4a49e] line-clamp-3 leading-[1.45]">
                          Across 774 local government areas, transparent BVAS
                          accreditation and public result sheets keep every
                          community informed and...
                        </p>
                      </a>
                    </div>
                  </div>
                )}

                {activeMenu === "resources" && (
                  <div className="grid grid-cols-[1fr_1.6fr_0.95fr] gap-8 min-h-[340px]">
                    <div className="border-r border-black/10 pr-6">
                      <p className="text-[12px] text-[#777772] mb-4">
                        Voter Guide
                      </p>
                      <h3 className="font-serif text-[32px] leading-[1.1] text-[#111110] mb-3">
                        Civic desk
                      </h3>
                      <p className="text-[13px] leading-[1.55] text-[#464643]">
                        Practical checklists, timelines, and Electoral Act
                        explainers for every first-time and returning voter.
                      </p>
                    </div>

                    <div className="px-2">
                      <p className="text-[12px] text-[#777772] mb-4">
                        Voter resources
                      </p>
                      <div className="grid grid-cols-2 gap-x-6">
                        <div className="space-y-4">
                          {RESOURCE_LINKS_LEFT.map((item) => (
                            <a
                              key={item.title}
                              href="#footer"
                              onClick={() => setActiveMenu(null)}
                              className="group block rounded-lg p-1 -m-1 hover:bg-black/5 transition-colors"
                            >
                              <div className="flex items-center gap-2 text-[15px] font-medium text-[#111110] group-hover:underline">
                                <span>{item.title}</span>
                                {item.badge && (
                                  <span className="rounded border border-black/25 px-1.5 py-0.5 text-[10px] font-normal leading-none">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <div className="text-[12px] text-[#676763] mt-0.5">
                                {item.desc}
                              </div>
                            </a>
                          ))}
                        </div>
                        <div className="space-y-4">
                          {RESOURCE_LINKS_RIGHT.map((item) => (
                            <a
                              key={item.title}
                              href="#footer"
                              onClick={() => setActiveMenu(null)}
                              className="group block rounded-lg p-1 -m-1 hover:bg-black/5 transition-colors"
                            >
                              <div className="text-[15px] font-medium text-[#111110] group-hover:underline">
                                {item.title}
                              </div>
                              <div className="text-[12px] text-[#676763] mt-0.5">
                                {item.desc}
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-[12px] text-[#777772] mb-4">
                        Featured
                      </p>
                      <a
                        href="#footer"
                        onClick={() => setActiveMenu(null)}
                        className="block rounded-xl bg-[#111110] p-3 text-[#f0f0eb] hover:opacity-95 transition-opacity"
                      >
                        <div className="overflow-hidden rounded-lg aspect-[16/10] bg-[#e6e6e0]">
                          <img
                            src="/assets/nav/resources-featured.jpg"
                            alt="Road to January 16, 2027"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="mt-3 text-[13px] font-medium">
                          Road to Jan 16, 2027
                        </div>
                        <p className="mt-1 text-[12px] text-[#a4a49e] line-clamp-3 leading-[1.45]">
                          Everything to know ahead of Nigeria&apos;s
                          presidential polls: PVC collection, BVAS checks, and
                          the 25% spread rule across...
                        </p>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 rounded-2xl bg-[#f4f4ef] border border-black/10 p-5 shadow-2xl space-y-3">
            {[
              "Candidates",
              "Ballot 2027",
              "Observers",
              "Voter Guide",
              "2027 Polls",
            ].map((item) => (
              <a
                key={item}
                href="#uploadSection"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-[15px] text-[#111110] border-b border-black/8 last:border-b-0"
              >
                {item}
              </a>
            ))}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="#footer"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded-full border border-[#111110]/70 py-2 text-[13px]"
              >
                Check PVC
              </a>
              <a
                href="#footer"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded-full bg-[#008751] text-[#f0f0eb] py-2 text-[13px]"
              >
                Get Alerts
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
