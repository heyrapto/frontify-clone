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
    title: "Digital Asset Management",
    desc: "Find, manage, and share brand assets",
  },
  {
    title: "AI",
    desc: "Built-in intelligence for your brand",
  },
  {
    title: "Guidelines",
    desc: "One home for your brand guidelines",
  },
  {
    title: "Templates",
    desc: "Create and scale on-brand content",
  },
  {
    title: "Analytics",
    desc: "See what's working across your brand.",
  },
  {
    title: "Integrations",
    desc: "Connect to the tools you already use.",
  },
];

const PARTNERSHIP_LINKS = [
  {
    title: "Frontify for Agencies",
    desc: "Build, manage and grow client brands.",
  },
  {
    title: "Become a partner",
    desc: "Get qualified to deliver Frontify to clients",
  },
  {
    title: "Partner directory",
    desc: "Browse expert agencies and brand consultants",
  },
];

const RESOURCE_LINKS_LEFT = [
  { title: "Blog", desc: "Read the latest from Frontify" },
  {
    title: "Webinars and events",
    desc: "Attend webinars and meet us at events",
  },
  { title: "Guides", desc: "Insights and best practices for brand teams" },
  {
    title: "Frontify Futures",
    desc: "Explore the biggest ideas in branding",
  },
  {
    title: "Kitchen",
    badge: "New",
    desc: "Discover new ideas and technologies",
  },
];

const RESOURCE_LINKS_RIGHT = [
  { title: "Help center", desc: "Find answers and how-to guides" },
  { title: "Customer support", desc: "Get help from our support team" },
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
        className="fixed top-3 left-3 right-3 md:top-3.5 md:left-4 md:right-4 z-50 mx-auto max-w-[1408px]"
      >
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between rounded-2xl bg-[#f0f0eb]/85 backdrop-blur-xl border border-black/10 px-4 py-2.5 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
        >
          {/* Left brand & hoverable nav triggers */}
          <div className="flex items-center gap-2 lg:gap-4 shrink-0">
            <a
              href="#top"
              onMouseEnter={() => {
                clearTimers();
                setActiveMenu(null);
              }}
              className="flex shrink-0 items-center justify-center p-1 mr-1 lg:mr-3 rounded-lg hover:opacity-80 transition-opacity"
              aria-label="Frontify Home"
            >
              <img
                src="/assets/logos/frontify-mark.svg"
                alt="Frontify"
                className="h-6 w-6 shrink-0"
              />
            </a>

            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {(
                [
                  { key: "platform", label: "Platform" },
                  { key: "customers", label: "Customers" },
                  { key: "partnerships", label: "Partnerships" },
                  { key: "resources", label: "Resources" },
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
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-normal tracking-[-0.01em] transition-colors cursor-pointer ${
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
            className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0"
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
              className="text-[13px] text-[#111110] hover:opacity-70 transition-opacity px-2 py-1"
            >
              Pricing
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
                className="inline-flex items-center gap-1 text-[13px] text-[#111110] hover:opacity-70 transition-opacity px-2 py-1 cursor-pointer"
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
                    { code: "DE", name: "Deutsch" },
                    { code: "FR", name: "Français" },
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
              className="inline-flex items-center justify-center rounded-full border border-[#111110]/70 px-4 py-1.5 text-[13px] text-[#111110] hover:bg-black/5 transition-colors"
            >
              Login
            </a>
            <a
              href="#footer"
              className="inline-flex items-center justify-center rounded-full bg-[#111110] px-4.5 py-1.5 text-[13px] text-[#f0f0eb] hover:bg-[#2a2a28] transition-colors"
            >
              Demo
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
                          Platform
                        </p>
                        <h3 className="font-serif text-[32px] leading-[1.1] text-[#111110] mb-3">
                          Explore Frontify
                        </h3>
                        <p className="text-[13px] leading-[1.55] text-[#464643]">
                          Everything you need to produce on-brand content — in
                          one intelligent platform.
                        </p>
                      </div>
                      <div className="pt-6">
                        <a
                          href="#uploadSection"
                          onClick={() => setActiveMenu(null)}
                          className="inline-flex items-center justify-center rounded-full bg-[#111110] px-5 py-2.5 text-[13px] text-[#f0f0eb] hover:bg-[#2a2a28] transition-colors"
                        >
                          Platform overview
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
                            src="/assets/nav/platform-featured.png"
                            alt="Frontify MCP"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="mt-3 text-[14px] font-medium">
                          Frontify MCP
                        </div>
                        <p className="mt-1 text-[12px] text-[#a4a49e] line-clamp-2">
                          Frontify is your brand intelligence layer: structured
                          guidelines and assets that keep AI outputs on-brand.
                        </p>
                      </a>
                    </div>
                  </div>
                )}

                {activeMenu === "customers" && (
                  <div className="grid grid-cols-[1fr_1.15fr] gap-8 min-h-[340px]">
                    <div className="pr-6">
                      <p className="text-[12px] text-[#777772] mb-5">
                        Customers
                      </p>
                      <div className="space-y-6">
                        <a
                          href="#storiesSection"
                          onClick={() => setActiveMenu(null)}
                          className="block group"
                        >
                          <h3 className="font-serif text-[32px] leading-[1.1] text-[#111110] group-hover:opacity-75 transition-opacity">
                            Success stories
                          </h3>
                          <p className="text-[13px] text-[#464643] mt-1">
                            Dive into real customer experiences.
                          </p>
                        </a>
                        <a
                          href="#storiesSection"
                          onClick={() => setActiveMenu(null)}
                          className="block group"
                        >
                          <h3 className="font-serif text-[32px] leading-[1.1] text-[#777772] group-hover:text-[#111110] transition-colors">
                            Built with Frontify
                          </h3>
                          <p className="text-[13px] text-[#676763] mt-1">
                            Explore how leading brands use Frontify.
                          </p>
                        </a>
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-xl bg-[#111110] max-h-[340px]">
                      <img
                        src="/assets/nav/customers-featured.png"
                        alt="Everpure customer story"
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
                          Partnerships
                        </p>
                        <h3 className="font-serif text-[32px] leading-[1.1] text-[#111110] mb-3">
                          Grow your agency
                        </h3>
                        <p className="text-[13px] leading-[1.55] text-[#464643]">
                          Our partnership program includes sales commissions,
                          expert support, and everything you need to scale.
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 pt-6">
                        <a
                          href="#footer"
                          onClick={() => setActiveMenu(null)}
                          className="inline-flex items-center justify-center rounded-full bg-[#111110] px-4.5 py-2 text-[13px] text-[#f0f0eb] hover:bg-[#2a2a28] transition-colors"
                        >
                          Become a partner
                        </a>
                        <a
                          href="#footer"
                          onClick={() => setActiveMenu(null)}
                          className="inline-flex items-center justify-center rounded-full border border-[#111110]/70 px-4.5 py-2 text-[13px] text-[#111110] hover:bg-black/5 transition-colors"
                        >
                          Get matched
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
                            src="/assets/nav/partnerships-featured.png"
                            alt="Peter Schmidt Group"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="mt-3 text-[13px] font-medium truncate">
                          How to streamline the global brand manageme...
                        </div>
                        <p className="mt-1 text-[12px] text-[#a4a49e] line-clamp-3 leading-[1.45]">
                          Brands must move faster, across more markets, and
                          coordinate more stakeholders than ever before—and the
                          right infrastructure is your...
                        </p>
                      </a>
                    </div>
                  </div>
                )}

                {activeMenu === "resources" && (
                  <div className="grid grid-cols-[1fr_1.6fr_0.95fr] gap-8 min-h-[340px]">
                    <div className="border-r border-black/10 pr-6">
                      <p className="text-[12px] text-[#777772] mb-4">
                        Resources
                      </p>
                      <h3 className="font-serif text-[32px] leading-[1.1] text-[#111110] mb-3">
                        Knowledge center
                      </h3>
                      <p className="text-[13px] leading-[1.55] text-[#464643]">
                        Tips, guides, and ideas to help you get more from
                        Frontify and your brand.
                      </p>
                    </div>

                    <div className="px-2">
                      <p className="text-[12px] text-[#777772] mb-4">
                        Knowledge center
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
                            src="/assets/nav/resources-featured.webp"
                            alt="Looking back at 2026"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="mt-3 text-[13px] font-medium">
                          Looking back at 2026
                        </div>
                        <p className="mt-1 text-[12px] text-[#a4a49e] line-clamp-3 leading-[1.45]">
                          Sofia Ryan, Frontify&apos;s chief product officer,
                          shares the thinking behind our product work and why we
                          make brand guidance part of everyday work for...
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
              "Platform",
              "Customers",
              "Partnerships",
              "Resources",
              "Pricing",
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
                Login
              </a>
              <a
                href="#footer"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded-full bg-[#111110] text-[#f0f0eb] py-2 text-[13px]"
              >
                Demo
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
