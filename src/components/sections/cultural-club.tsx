import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/reveal";
import { clubStory } from "@/content/club";
import { siteConfig } from "@/content/site";
import type { AppLocale } from "@/i18n/routing";

export async function CulturalClub({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "club" });

  return (
    <section id="klub" className="scroll-mt-24 bg-juniper py-12 text-primary-foreground md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-leaf">
            {t("eyebrowPrefix")} {siteConfig.name}
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-3xl sm:text-4xl md:text-5xl">
            {t("heading")}
          </h2>
        </Reveal>
        <div className="mt-10 grid items-start gap-9 md:mt-14 md:grid-cols-[1.08fr_0.92fr] md:gap-10 lg:gap-14">
          <Reveal delay={140} className="order-2 md:order-1">
            <div className="space-y-5 text-left text-base leading-relaxed text-primary-foreground/82 md:text-lg">
              {clubStory[locale].map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={index === clubStory[locale].length - 1 ? "font-medium text-leaf" : ""}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={220} className="order-1 md:order-2">
            <div className="relative mx-auto mt-4 w-full max-w-[22rem] rotate-[1.8deg] pt-3">
              <span
                aria-hidden="true"
                className="absolute top-0 left-1/2 z-10 h-8 w-28 -translate-x-1/2 -rotate-[2deg] bg-[#d8c99f]/80 shadow-sm backdrop-blur-[1px]"
              />
              <div className="overflow-hidden rounded-[3px] shadow-xl">
                <Image
                  src="/images/cultural-club-vinyl.jpeg"
                  alt="Участница культурного клуба слушает виниловую пластинку"
                  width={1065}
                  height={1600}
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
