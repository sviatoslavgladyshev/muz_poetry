"use client";

import { ArrowRight, CalendarPlus } from "lucide-react";
import type { MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { scrollToSectionId } from "@/lib/scroll-to-section";

/**
 * The HTML layer of the hero: headline, supporting copy and calls to action.
 *
 * This is plain, server-rendered markup sitting above the canvas — it is present
 * and readable before any JavaScript runs and whether or not WebGL is available.
 * Its animation is driven entirely by CSS custom properties written by
 * `DoorHeroSection`, so scrolling never re-renders React.
 */

export type DoorHeroCopy = {
  eyebrow: string;
  brandDescriptor: string;
  brandName: string;
  subtitle: string;
  ctaTrial: string;
  ctaAfisha: string;
  scrollHint: string;
};

function jumpTo(id: string) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToSectionId(id);
  };
}

export function HeroCopyOverlay({ copy }: { copy: DoorHeroCopy }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center">
      {/*
        Lead copy: legible over the closed doors, then lifted away as the leaves
        part so it never fights the section being revealed behind them.
      */}
      <div
        className="door-hero-lead pointer-events-auto relative flex w-full max-w-[40rem] flex-col items-center rounded-2xl px-5 py-8 sm:px-8 sm:py-10"
        style={{
          opacity: "var(--hero-lead-opacity, 1)",
          transform: "translate3d(0, var(--hero-lead-y, 0px), 0)",
        }}
      >
        <h1 className="font-display text-5xl leading-none text-candle [text-shadow:0_3px_4px_rgba(0,0,0,0.98),0_10px_30px_rgba(0,0,0,0.92)] sm:text-6xl md:text-7xl">
          {copy.brandName}
        </h1>

        <p className="mt-4 font-display text-xl leading-tight text-candle [text-shadow:0_2px_3px_rgba(0,0,0,0.95),0_8px_24px_rgba(0,0,0,0.9)] sm:text-2xl md:text-[1.75rem]">
          {copy.brandDescriptor}
        </p>

        <div className="mt-10 flex flex-col items-center gap-2 sm:flex-row">
          <Button
            render={<a href="#kontakty" onClick={jumpTo("kontakty")} />}
            nativeButton={false}
            className="h-9 gap-2 bg-candle px-4 font-semibold text-primary shadow-[0_7px_22px_-7px_rgba(0,0,0,0.8)] hover:bg-candle/90 hover:text-primary"
          >
            <CalendarPlus />
            {copy.ctaTrial}
          </Button>
          <Button
            render={<a href="#afisha" onClick={jumpTo("afisha")} />}
            nativeButton={false}
            variant="ghost"
            className="h-9 gap-2 border-[0.5px] border-candle/40 bg-primary/60 px-4 text-candle shadow-[0_7px_20px_-9px_rgba(0,0,0,0.8)] backdrop-blur-[2px] hover:bg-primary/75 hover:text-candle"
          >
            {copy.ctaAfisha}
            <ArrowRight />
          </Button>
        </div>
      </div>

      {/* Scroll affordance — the only instruction the hero gives. */}
      <div
        aria-hidden="true"
        className="door-hero-hint absolute bottom-8 flex flex-col items-center gap-2"
        style={{ opacity: "var(--hero-hint-opacity, 1)" }}
      >
        <span className="text-[0.75rem] font-medium tracking-[0.22em] text-candle/80 uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
          {copy.scrollHint}
        </span>
        <span className="h-9 w-px bg-gradient-to-b from-leaf to-transparent" />
      </div>
    </div>
  );
}
