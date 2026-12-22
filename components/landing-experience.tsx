"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { PartnerMarquee } from "@/components/sections/partner-marquee";
import { UploadIntelligenceSection } from "@/components/sections/upload-intelligence";
import { AskFetchEngineSection } from "@/components/sections/ask-fetch-engine";
import { GuidelinesAssistantSection } from "@/components/sections/guidelines-assistant";
import { TemplatesVariablesSection } from "@/components/sections/templates-variables";
import { EverywhereMarqueeSection } from "@/components/sections/everywhere-marquee";
import { CustomerStoriesSection } from "@/components/sections/customer-stories";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, Draggable, useGSAP);

export function LandingExperience() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(timer);
    };
  }, []);

  useGSAP(
    () => {
      if (!wrapperRef.current || !contentRef.current) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // 1. GSAP Smooth Scrolling
      const smoother = ScrollSmoother.create({
        wrapper: wrapperRef.current,
        content: contentRef.current,
        smooth: prefersReducedMotion ? 0 : 1.15,
        effects: !prefersReducedMotion,
        smoothTouch: 0.1,
      });

      const handleAnchorClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement | null)?.closest(
          'a[href^="#"]'
        ) as HTMLAnchorElement | null;
        if (!anchor) return;
        const hash = anchor.getAttribute("href");
        if (!hash || hash === "#") return;
        const targetEl = document.querySelector(hash);
        if (targetEl) {
          e.preventDefault();
          smoother.scrollTo(targetEl, true, "top top");
        }
      };
      document.addEventListener("click", handleAnchorClick);

      if (prefersReducedMotion) {
        return () => {
          document.removeEventListener("click", handleAnchorClick);
          smoother.kill();
        };
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const contentEl = contentRef.current!;

        const getRelRect = (el: HTMLElement) => {
          const cRect = contentEl.getBoundingClientRect();
          const eRect = el.getBoundingClientRect();
          return {
            x: eRect.left - cRect.left,
            y: eRect.top - cRect.top,
            width: eRect.width,
            height: eRect.height,
          };
        };

        // ------------------------------------------------------------------
        // A. HERO DRAGGABLE SELECTION -> CONTINUOUS ZOOM-OUT -> UPLOAD DROPZONE
        //    Uses width/height + --clip-* inset on the full-bleed cover boxes:
        //    1) Captures the EXACT dragged region of the hero image.
        //    2) Zooms out & shrinks in ONE continuous linear motion (no jumps, no stretch).
        //    3) Hero background stays intact and subtly insets/scales behind it.
        // ------------------------------------------------------------------
        const heroStage = document.getElementById("hero-cover-stage");
        const clipHandle = document.getElementById("hero-clip-handle");
        const box1 = document.querySelector<HTMLElement>(".hero-clip-box-1");
        const box2 = document.querySelector<HTMLElement>(".hero-clip-box-2");
        const box3 = document.querySelector<HTMLElement>(".hero-clip-box-3");
        const dropTarget = document.getElementById("upload-drop-target");

        const clipRect = { top: 55, right: 35, bottom: 10, left: 35 };

        const syncHeroHandle = () => {
          if (!heroStage || !clipHandle || !box1 || !box2 || !box3) return;
          const sRect = heroStage.getBoundingClientRect();
          if (!sRect.width || !sRect.height) return;

          const w = Math.min(390, Math.max(290, sRect.width * 0.28));
          const h = Math.round(w * 0.68);
          const leftPx = (sRect.width - w) / 2;
          const topPx = Math.max(sRect.height * 0.54, sRect.height - h - 52);

          gsap.set(clipHandle, {
            left: leftPx,
            top: topPx,
            width: w,
            height: h,
            x: 0,
            y: 0,
          });

          clipRect.left = (leftPx / sRect.width) * 100;
          clipRect.top = (topPx / sRect.height) * 100;
          clipRect.right = ((sRect.width - leftPx - w) / sRect.width) * 100;
          clipRect.bottom = ((sRect.height - topPx - h) / sRect.height) * 100;

          gsap.set([box1, box2, box3], {
            "--clip-top": `${clipRect.top}%`,
            "--clip-right": `${clipRect.right}%`,
            "--clip-bottom": `${clipRect.bottom}%`,
            "--clip-left": `${clipRect.left}%`,
          });
        };

        syncHeroHandle();

        let heroDraggable: Draggable | null = null;
        let heroToUploadTl: gsap.core.Timeline | null = null;

        if (heroStage && clipHandle && box1 && box2 && box3 && dropTarget) {
          const updateClipFromHandle = () => {
            const sRect = heroStage.getBoundingClientRect();
            const hRect = clipHandle.getBoundingClientRect();
            if (!sRect.width || !sRect.height) return;

            clipRect.left = Math.max(
              0,
              ((hRect.left - sRect.left) / sRect.width) * 100
            );
            clipRect.top = Math.max(
              0,
              ((hRect.top - sRect.top) / sRect.height) * 100
            );
            clipRect.right = Math.max(
              0,
              ((sRect.right - hRect.right) / sRect.width) * 100
            );
            clipRect.bottom = Math.max(
              0,
              ((sRect.bottom - hRect.bottom) / sRect.height) * 100
            );

            gsap.set([box1, box2, box3], {
              "--clip-top": `${clipRect.top}%`,
              "--clip-right": `${clipRect.right}%`,
              "--clip-bottom": `${clipRect.bottom}%`,
              "--clip-left": `${clipRect.left}%`,
            });
          };

          const [dragInstance] = Draggable.create(clipHandle, {
            type: "x,y",
            bounds: heroStage,
            inertia: false,
            onDrag: updateClipFromHandle,
            onDragEnd: () => {
              updateClipFromHandle();
              if (heroToUploadTl) {
                heroToUploadTl.invalidate();
                ScrollTrigger.refresh();
                updateClipFromHandle();
              }
            },
          });
          heroDraggable = dragInstance;

          let cachedDrop = { x: 0, y: 0, width: 200, height: 160 };
          const measureHeroToDrop = () => {
            const sRect = heroStage.getBoundingClientRect();
            const dRect = dropTarget.getBoundingClientRect();
            cachedDrop = {
              x: dRect.left - sRect.left,
              y: dRect.top - sRect.top,
              width: dRect.width,
              height: dRect.height,
            };
          };
          measureHeroToDrop();

          // Subtle scale/inset on hero background while scrolling away
          gsap.to(".hero-bg-img", {
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: "#top",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          heroToUploadTl = gsap.timeline({
            scrollTrigger: {
              trigger: "#top",
              start: "top top",
              endTrigger: "#mediaboxPin",
              end: "center 52%",
              scrub: true,
              invalidateOnRefresh: true,
              onRefresh: measureHeroToDrop,
              onUpdate: (self) => {
                if (heroDraggable) {
                  if (self.progress > 0.015) {
                    heroDraggable.disable();
                    gsap.set(clipHandle, { pointerEvents: "none" });
                  } else {
                    heroDraggable.enable();
                    gsap.set(clipHandle, { pointerEvents: "auto" });
                  }
                }
              },
            },
          });

          // ONE single continuous motion (ease: "none") from Hero box -> Upload dropzone!
          // Animating width/height + object-cover prevents ANY stretching at any scroll %
          heroToUploadTl
            .to(
              ".hero-frame-pills",
              {
                opacity: 0,
                filter: "blur(6px)",
                duration: 0.06,
                ease: "none",
              },
              0
            )
            .to(
              clipHandle,
              { autoAlpha: 0, duration: 0.005, ease: "none" },
              0.002
            )
            .to(
              [box2, box3],
              { opacity: 1, duration: 0.04, ease: "none" },
              0.01
            )
            .fromTo(
              box1,
              {
                x: 0,
                y: 0,
                width: () => heroStage.getBoundingClientRect().width,
                height: () => heroStage.getBoundingClientRect().height,
                "--clip-top": () => `${clipRect.top}%`,
                "--clip-right": () => `${clipRect.right}%`,
                "--clip-bottom": () => `${clipRect.bottom}%`,
                "--clip-left": () => `${clipRect.left}%`,
              },
              {
                x: () => cachedDrop.x,
                y: () => cachedDrop.y,
                width: () => cachedDrop.width,
                height: () => cachedDrop.height,
                "--clip-top": "0%",
                "--clip-right": "0%",
                "--clip-bottom": "0%",
                "--clip-left": "0%",
                duration: 0.96,
                ease: "none",
              },
              0
            )
            .fromTo(
              box2,
              {
                x: 0,
                y: 0,
                width: () => heroStage.getBoundingClientRect().width,
                height: () => heroStage.getBoundingClientRect().height,
                "--clip-top": () => `${clipRect.top}%`,
                "--clip-right": () => `${clipRect.right}%`,
                "--clip-bottom": () => `${clipRect.bottom}%`,
                "--clip-left": () => `${clipRect.left}%`,
              },
              {
                x: () => cachedDrop.x,
                y: () => cachedDrop.y - 6,
                width: () => cachedDrop.width,
                height: () => cachedDrop.height,
                "--clip-top": "0%",
                "--clip-right": "4%",
                "--clip-bottom": "0%",
                "--clip-left": "4%",
                duration: 0.96,
                ease: "none",
              },
              0
            )
            .fromTo(
              box3,
              {
                x: 0,
                y: 0,
                width: () => heroStage.getBoundingClientRect().width,
                height: () => heroStage.getBoundingClientRect().height,
                "--clip-top": () => `${clipRect.top}%`,
                "--clip-right": () => `${clipRect.right}%`,
                "--clip-bottom": () => `${clipRect.bottom}%`,
                "--clip-left": () => `${clipRect.left}%`,
              },
              {
                x: () => cachedDrop.x,
                y: () => cachedDrop.y - 12,
                width: () => cachedDrop.width,
                height: () => cachedDrop.height,
                "--clip-top": "0%",
                "--clip-right": "8%",
                "--clip-bottom": "0%",
                "--clip-left": "8%",
                duration: 0.96,
                ease: "none",
              },
              0
            )
            // Seamless handoff to Upload grid
            .to(
              [box1, box2, box3],
              { opacity: 0, duration: 0.02, ease: "none" },
              0.96
            )
            .to(
              ".upload-cards-grid",
              { opacity: 1, duration: 0.02, ease: "none" },
              0.96
            );
        }

        // ------------------------------------------------------------------
        // B. UPLOAD ASSETS -> FAN OUT 4x2 COMPACT GRID -> VERTICAL LABEL SCROLL
        // ------------------------------------------------------------------
        const uploadGrid = document.querySelector(".upload-cards-grid");
        const gridCards = gsap.utils.toArray<HTMLElement>(".upload-grid-card");
        const gridThumbs = gsap.utils.toArray<HTMLElement>(".upload-card-thumb");
        const labelTracks = gsap.utils.toArray<HTMLElement>(
          ".upload-card-label-track"
        );

        if (uploadGrid && gridCards.length > 0 && dropTarget) {
          const getCenterOffset = (card: HTMLElement, index: number) => {
            const dRect = dropTarget.getBoundingClientRect();
            const cRect = card.getBoundingClientRect();
            const dx = dRect.left + dRect.width / 2;
            const dy = dRect.top + dRect.height / 2;
            const cx = cRect.left + cRect.width / 2;
            const cy = cRect.top + cRect.height / 2;
            const stackOffsetY = -Math.min(index, 2) * 5;
            return {
              x: dx - cx,
              y: dy - cy + stackOffsetY,
            };
          };

          gsap.set(uploadGrid, { opacity: 0 });
          gsap.set(gridCards, {
            x: (i, el) => getCenterOffset(el as HTMLElement, i).x,
            y: (i, el) => getCenterOffset(el as HTMLElement, i).y,
            scale: (i) => (i === 0 ? 1.0 : 0.94 - i * 0.02),
            opacity: (i) => (i < 3 ? 1 : 0),
          });
          gsap.set(gridThumbs, { rotation: 0 });
          gsap.set(".upload-card-label-window", { opacity: 0 });
          gsap.set(labelTracks, { yPercent: 0 });
          gsap.set(".upload-status-bar", { opacity: 0, y: 12 });

          const uploadTl = gsap.timeline({
            scrollTrigger: {
              trigger: "#mediaboxPin",
              start: "center 52%",
              end: "+=2400",
              pin: true,
              pinSpacing: true,
              scrub: 0.75,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });

          uploadTl
            .to(
              ".upload-files-title",
              { opacity: 0, duration: 0.2, ease: "none" },
              0.02
            )
            .to(
              ".upload-breadcrumb",
              { opacity: 1, duration: 0.25, ease: "none" },
              0.05
            )
            .to(
              ".upload-dropzone-frame",
              {
                borderColor: "transparent",
                backgroundColor: "transparent",
                duration: 0.4,
              },
              0.08
            )
            .to(
              gridCards,
              {
                x: 0,
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.55,
                stagger: 0.025,
                ease: "back.out(1.15)",
              },
              0.08
            )
            .to(
              gridThumbs,
              {
                rotation: 6,
                duration: 0.5,
                ease: "power2.out",
              },
              0.15
            )
            .to(
              ".upload-status-bar",
              { opacity: 1, y: 0, duration: 0.2 },
              0.52
            )
            .to(
              ".upload-card-label-window",
              { opacity: 1, duration: 0.2 },
              0.52
            )
            .to(
              labelTracks,
              { yPercent: -25, duration: 0.28, ease: "power2.out" },
              0.85
            )
            .to(
              labelTracks,
              { yPercent: -50, duration: 0.28, ease: "power2.out" },
              1.25
            )
            .to(
              labelTracks,
              { yPercent: -75, duration: 0.28, ease: "power2.out" },
              1.65
            )
            .to(".status-generating", { opacity: 0, duration: 0.18 }, 1.65)
            .to(".status-generated", { opacity: 1, duration: 0.22 }, 1.75)
            .to({}, { duration: 0.25 });
        }

        // ------------------------------------------------------------------
        // C. ASK FOR IT. LET AI FETCH IT. (TYPEWRITER + POPOVER + 3D FLIP)
        // ------------------------------------------------------------------
        const enginePin = document.getElementById("enginePin");
        const searchInput = document.querySelector<HTMLInputElement>(
          ".engine-search-input"
        );
        const searchDialog = document.querySelector<HTMLElement>(
          ".engine-search-dialog"
        );
        const resultCards = gsap.utils.toArray<HTMLElement>(
          ".engine-result-card"
        );
        const dropCheck = document.querySelector<HTMLElement>(
          ".engine-drop-check"
        );

        if (enginePin && searchInput && searchDialog && resultCards.length) {
          gsap.set(searchDialog, {
            autoAlpha: 0,
            y: 12,
            scale: 0.96,
            filter: "blur(8px)",
          });
          gsap.set(resultCards, { rotationY: 0 });
          if (dropCheck) {
            gsap.set(dropCheck, { autoAlpha: 0, scale: 1.8 });
          }

          let isFlipped = false;
          const flipTl = gsap.timeline({ paused: true });
          flipTl
            .to(
              searchDialog,
              {
                autoAlpha: 0,
                y: 10,
                scale: 0.96,
                filter: "blur(8px)",
                duration: 0.3,
                ease: "power3.in",
              },
              0
            )
            .to(
              resultCards,
              {
                rotationY: 180,
                duration: 0.75,
                stagger: 0.055,
                ease: "back.out(1.05)",
              },
              0.05
            );
          if (dropCheck) {
            flipTl.to(
              dropCheck,
              {
                autoAlpha: 1,
                scale: 1,
                duration: 0.45,
                ease: "back.out(1.4)",
              },
              0.42
            );
          }

          const queryText = "Relaxed aspirational portrait";
          const typeState = { len: 0 };

          const engineTl = gsap.timeline({
            scrollTrigger: {
              trigger: enginePin,
              start: "center 54%",
              end: "+=2100",
              pin: true,
              pinSpacing: true,
              scrub: 0.65,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onLeaveBack: () => {
                searchInput.value = "";
              },
              onUpdate: (self) => {
                const flippedNow = self.progress >= 0.64;
                if (flippedNow !== isFlipped) {
                  isFlipped = flippedNow;
                  if (flippedNow) {
                    searchInput.value = queryText;
                    flipTl.timeScale(1).play(0);
                  } else {
                    flipTl.timeScale(1.8).reverse();
                  }
                }
              },
            },
          });

          engineTl
            .to(
              searchDialog,
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                duration: 0.25,
                ease: "power3.out",
              },
              0.1
            )
            .to(
              typeState,
              {
                len: queryText.length,
                duration: 0.75,
                ease: "none",
                onUpdate: () => {
                  const count = Math.round(typeState.len);
                  if (count === 0) {
                    searchInput.value = "";
                  } else if (isFlipped) {
                    searchInput.value = queryText;
                  } else {
                    searchInput.value = `${queryText.slice(0, count)}|`;
                  }
                },
              },
              0.08
            )
            .to({}, { duration: 0.45 });
        }

        // ------------------------------------------------------------------
        // D. DROP FLIPPED CARD 1 INTO GUIDELINES PORTAL SLOT
        //    (scrub: true with 0 lag + completes before #guidelinesSection pins at top 72px = ZERO jump!)
        // ------------------------------------------------------------------
        const engineDropSlot = document.getElementById("engine-drop-slot");
        const engineDropCard = document.getElementById("engine-drop-card");
        const guidelinesTarget = document.getElementById(
          "guidelines-drop-target"
        );
        const guidelinesImg = document.querySelector<HTMLElement>(
          ".guidelines-drop-img"
        );
        const transferCard = document.getElementById("guidelines-transfer-card");

        if (
          engineDropSlot &&
          engineDropCard &&
          guidelinesTarget &&
          guidelinesImg &&
          transferCard
        ) {
          let cachedStart = getRelRect(engineDropSlot);
          let cachedEnd = getRelRect(guidelinesTarget);

          const measureTransfer = () => {
            cachedStart = getRelRect(engineDropSlot);
            cachedEnd = getRelRect(guidelinesTarget);
          };

          measureTransfer();

          gsap.set(transferCard, {
            autoAlpha: 0,
            x: () => cachedStart.x,
            y: () => cachedStart.y,
            width: () => cachedStart.width,
            height: () => cachedStart.height,
          });

          const dropTl = gsap.timeline({
            scrollTrigger: {
              trigger: "#guidelinesSection",
              start: "top 95%",
              end: "top 96px",
              scrub: true,
              invalidateOnRefresh: true,
              onRefresh: measureTransfer,
              onEnter: () => {
                measureTransfer();
                gsap.set(engineDropCard, { autoAlpha: 0 });
                gsap.set(transferCard, { autoAlpha: 1 });
                gsap.set(guidelinesImg, { opacity: 0 });
                if (dropCheck) {
                  gsap.to(dropCheck, { autoAlpha: 0, duration: 0.15 });
                }
              },
              onLeave: () => {
                gsap.set(transferCard, { autoAlpha: 0 });
                gsap.set(guidelinesImg, { opacity: 1 });
              },
              onEnterBack: () => {
                measureTransfer();
                gsap.set(transferCard, { autoAlpha: 1 });
                gsap.set(guidelinesImg, { opacity: 0 });
              },
              onLeaveBack: () => {
                gsap.set(transferCard, { autoAlpha: 0 });
                gsap.set(engineDropCard, { autoAlpha: 1 });
                gsap.set(guidelinesImg, { opacity: 0 });
                if (dropCheck) {
                  gsap.to(dropCheck, { autoAlpha: 1, duration: 0.15 });
                }
              },
            },
          });

          dropTl.fromTo(
            transferCard,
            {
              x: () => cachedStart.x,
              y: () => cachedStart.y,
              width: () => cachedStart.width,
              height: () => cachedStart.height,
            },
            {
              x: () => cachedEnd.x,
              y: () => cachedEnd.y,
              width: () => cachedEnd.width,
              height: () => cachedEnd.height,
              ease: "none",
            }
          );
        }

        // ------------------------------------------------------------------
        // E. PINNED GUIDELINES -> BRAND ASSISTANT MODAL + AUTO CONVO SCRUB
        // ------------------------------------------------------------------
        const guidelinesTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#guidelinesSection",
            start: "top 72px",
            end: "+=2100",
            pin: true,
            pinSpacing: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        guidelinesTl
          .to({}, { duration: 0.2 })
          .to(
            ".guidelines-header-one",
            { opacity: 0, y: -16, duration: 0.25 },
            0.22
          )
          .to(
            ".guidelines-header-two",
            { opacity: 1, y: 0, duration: 0.28 },
            0.3
          )
          .to(
            ".guidelines-portal",
            { filter: "blur(8px)", opacity: 0.85, duration: 0.35 },
            0.25
          )
          .fromTo(
            ".assistant-modal-overlay",
            { opacity: 0, scale: 0.86, filter: "blur(10px)" },
            {
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
              pointerEvents: "auto",
              duration: 0.35,
              ease: "back.out(1.3)",
            },
            0.3
          )
          .to(
            ".assistant-welcome",
            {
              opacity: 0,
              y: -16,
              filter: "blur(6px)",
              duration: 0.25,
            },
            0.78
          )
          .fromTo(
            ".assistant-question",
            { opacity: 0, y: 16, filter: "blur(6px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.25 },
            0.9
          )
          .fromTo(
            ".assistant-answer",
            { opacity: 0, y: 14, filter: "blur(6px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.3 },
            1.02
          )
          .to({}, { duration: 0.35 });

        // ------------------------------------------------------------------
        // F. ADAPT, LOCALIZE, AND PUBLISH
        // ------------------------------------------------------------------
        const designContext = document.querySelector(".design-context");
        if (designContext) {
          gsap.set(".design-area", {
            clipPath: "inset(66% 48% 32% 48% round 8px)",
          });
          gsap.set(".design-area-card", { scale: 1.18 });
          gsap.set(".design-area-sidebar", {
            scale: 0.82,
            transformOrigin: "left center",
            opacity: 0,
            filter: "blur(8px)",
          });
          gsap.set(".design-config", { yPercent: 20, autoAlpha: 0 });

          const designTl = gsap.timeline({
            scrollTrigger: {
              trigger: designContext,
              start: "center 52%",
              end: "+=2300",
              pin: true,
              pinSpacing: true,
              scrub: 0.75,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });

          designTl
            .to(
              ".design-figma-item",
              {
                y: 230,
                scale: 0.78,
                autoAlpha: 0,
                filter: "blur(6px)",
                duration: 0.35,
                ease: "power2.out",
              },
              0.02
            )
            .to(
              ".design-drop-label",
              { autoAlpha: 0, duration: 0.2, ease: "none" },
              0.04
            )
            .to(
              ".design-drop-zone",
              {
                scale: 1.05,
                opacity: 0,
                duration: 0.35,
                ease: "power1.out",
              },
              0.12
            )
            .to(
              ".design-area",
              {
                clipPath: "inset(0% 0% 0% 0% round 8px)",
                duration: 0.65,
                ease: "power2.inOut",
              },
              0.24
            )
            .to(
              ".design-area-card",
              {
                scale: 1,
                stagger: 0.04,
                duration: 0.65,
                ease: "power2.inOut",
              },
              0.24
            )
            .to(
              ".design-area-sidebar",
              {
                scale: 1,
                opacity: 1,
                filter: "blur(0px)",
                duration: 0.42,
                ease: "power2.out",
              },
              0.92
            )
            .to(
              ".design-config",
              {
                yPercent: 0,
                autoAlpha: 1,
                stagger: 0.04,
                duration: 0.34,
              },
              0.98
            )
            .to(
              ".design-config-img-btn",
              { borderColor: "#111110", duration: 0.15 },
              1.42
            )
            .to(
              ".template-img-primary",
              { opacity: 0, duration: 0.25, ease: "power1.inOut" },
              1.5
            )
            .to(
              ".template-img-secondary",
              { opacity: 1, duration: 0.25, ease: "power1.inOut" },
              1.5
            )
            .to({}, { duration: 0.35 });
        }

        return () => {
          heroDraggable?.kill();
        };
      });

      // Mobile clean state without heavy pinning
      mm.add("(max-width: 767px)", () => {
        gsap.set("#hero-clip-handle", {
          left: "50%",
          top: "64%",
          xPercent: -50,
          width: 280,
          height: 195,
        });
        gsap.set(".hero-clip-box", { display: "none" });
        gsap.set(".upload-files-title", { display: "none" });
        gsap.set(".upload-breadcrumb", { opacity: 1 });
        gsap.set(".upload-card-label-window", { opacity: 1 });
        gsap.set(".upload-card-label-track", { yPercent: -75 });
        gsap.set(".upload-status-bar", { opacity: 1 });
        gsap.set(".status-generating", { opacity: 0 });
        gsap.set(".status-generated", { opacity: 1 });
        gsap.set(".engine-result-card", { rotationY: 180 });
        gsap.set(".guidelines-drop-img", { opacity: 1 });
        gsap.set(".assistant-modal-overlay", {
          opacity: 1,
          scale: 1,
          position: "relative",
          marginTop: "24px",
        });
        gsap.set(".assistant-welcome", { opacity: 0 });
        gsap.set(".assistant-question", { opacity: 1 });
        gsap.set(".assistant-answer", { opacity: 1 });
        gsap.set(".design-figma-item, .design-drop-zone", { display: "none" });
      });

      return () => {
        document.removeEventListener("click", handleAnchorClick);
        mm.revert();
        smoother.kill();
      };
    },
    { scope: wrapperRef }
  );

  return (
    <>
      <Navbar />

      <div ref={wrapperRef} id="smooth-wrapper">
        <div
          ref={contentRef}
          id="smooth-content"
          className="relative bg-[#f0f0eb]"
        >
          {/* Ask for it -> Guidelines Transfer Card (width/height + object-cover, zero stretch & zero jump) */}
          <div
            id="guidelines-transfer-card"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-40 overflow-hidden rounded-[6px] opacity-0 shadow-[0_14px_38px_rgba(0,0,0,0.16)] will-change-transform hidden md:block"
          >
            <img
              src="/assets/media/drop.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <main>
            <HeroSection />
            <PartnerMarquee />
            <UploadIntelligenceSection />
            <AskFetchEngineSection />
            <GuidelinesAssistantSection />
            <TemplatesVariablesSection />
            <EverywhereMarqueeSection />
            <CustomerStoriesSection />
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}
