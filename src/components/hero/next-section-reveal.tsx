"use client";

import { BookOpen, Drama, Heart, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";

/**
 * What the visitor sees through the doorway: the opening of the next section.
 *
 * Rendered full-bleed under the door layer, and again inside the doorway opening
 * (clipped) so the peek during the swing matches the final composition exactly.
 */

export type NextSectionCopy = {
  eyebrow: string;
  heading: string;
  mission: string;
  highlights: Array<{
    icon: "heart" | "sparkles" | "book-open" | "drama";
    title: string;
    description: string;
  }>;
};

const highlightIcons = {
  heart: Heart,
  sparkles: Sparkles,
  "book-open": BookOpen,
  drama: Drama,
} as const;

function NextSectionBody({
  copy,
  headingId,
}: {
  copy: NextSectionCopy;
  headingId?: string;
}) {
  const highlightsRef = useRef<HTMLDivElement>(null);
  const interactionRef = useRef(false);

  useEffect(() => {
    const scroller = highlightsRef.current;
    if (!scroller) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1280px)");

    const advance = () => {
      if (interactionRef.current || reducedMotion.matches || desktop.matches) return;

      const cards = Array.from(scroller.children) as HTMLElement[];
      if (cards.length < 2) return;

      const current = cards.reduce((closest, card, index) =>
        Math.abs(card.offsetLeft - scroller.scrollLeft) <
        Math.abs(cards[closest].offsetLeft - scroller.scrollLeft)
          ? index
          : closest,
      0);
      const next = cards[(current + 1) % cards.length];
      scroller.scrollTo({ left: next.offsetLeft, behavior: "smooth" });
    };

    const intervalId = window.setInterval(advance, 4500);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <>
      <div className="absolute inset-0 bg-candle" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_65%_at_50%_40%,color-mix(in_oklab,var(--candle)_92%,white)_0%,var(--candle)_52%,var(--secondary)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-leaf/30" />

      <div className="relative h-full overflow-x-hidden overflow-y-auto overscroll-y-auto xl:overflow-hidden">
        {/* Deliberately unanimated: this composition is revealed by the doors
            parting, so any drift of its own would read as the text sliding. */}
        <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col items-center justify-center px-5 pt-20 pb-16 text-center md:px-8 md:pt-24 md:pb-20">
          <p className="text-xs font-semibold tracking-[0.25em] text-leaf uppercase">
            {copy.eyebrow}
          </p>
          <h2
            id={headingId}
            className="mt-3 max-w-3xl font-display text-2xl leading-[1.08] text-primary sm:text-3xl md:mt-4 md:text-4xl"
          >
            {copy.heading}
          </h2>
          <div className="mt-4 max-w-2xl space-y-3 text-left text-sm leading-relaxed text-foreground/75 md:mt-5 md:text-base">
            {copy.mission.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div
            ref={highlightsRef}
            onPointerDown={() => {
              interactionRef.current = true;
            }}
            onPointerUp={() => {
              interactionRef.current = false;
            }}
            onPointerCancel={() => {
              interactionRef.current = false;
            }}
            className="mt-5 mb-4 grid w-full max-w-6xl snap-x snap-mandatory grid-flow-col auto-cols-[min(82vw,300px)] touch-pan-x touch-pan-y items-start gap-3 overflow-x-auto overscroll-x-contain px-0.5 pb-6 text-left [scrollbar-width:none] md:mt-7 md:mb-6 md:auto-cols-[minmax(280px,46vw)] md:gap-4 md:pb-8 xl:grid-flow-row xl:grid-cols-4 xl:auto-cols-auto xl:items-stretch xl:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {copy.highlights.map((highlight) => {
              const Icon = highlightIcons[highlight.icon];

              return (
                <article
                  key={highlight.title}
                  className="flex min-w-0 snap-start flex-col rounded-[6px] border border-leaf/25 bg-card/80 px-5 py-4 xl:h-full"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="size-4 shrink-0 text-leaf" />
                    <h3 className="font-display text-lg leading-tight text-primary">
                      {highlight.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {highlight.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export function NextSectionReveal({ copy }: { copy: NextSectionCopy }) {
  return (
    <section
      aria-labelledby="door-about-heading"
      className="absolute inset-0 overflow-hidden bg-candle"
    >
      <NextSectionBody copy={copy} headingId="door-about-heading" />
    </section>
  );
}
