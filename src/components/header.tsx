"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { useTranslations } from "next-intl";
import { CalendarPlus, Info, MapPin, Menu } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useActiveNavSection } from "@/components/use-active-nav-section";
import { Link } from "@/i18n/navigation";
import {
  navLinks,
  primaryNavLinks,
  secondaryNavLinks,
} from "@/content/site";
import type { AppLocale } from "@/i18n/routing";
import {
  scrollToSectionId,
  sectionIdFromHref,
} from "@/lib/scroll-to-section";
import { cn } from "@/lib/utils";

function navLinkClass(active: boolean) {
  return cn(
    "inline-flex h-full items-center text-sm font-medium leading-none transition-colors",
    active
      ? "text-primary"
      : "text-foreground/90 hover:text-primary",
  );
}

function handleSectionNav(event: MouseEvent<HTMLAnchorElement>, href: string) {
  const id = sectionIdFromHref(href);
  if (!id) return;
  event.preventDefault();
  scrollToSectionId(id);
}

export function Header({ locale }: { locale: AppLocale }) {
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const frameRef = useRef<number | null>(null);
  const activeSection = useActiveNavSection();
  const t = useTranslations("nav");

  useEffect(() => {
    const onScroll = () => {
      if (frameRef.current !== null) return;

      frameRef.current = window.requestAnimationFrame(() => {
        const nextScrolled = window.scrollY > 32;
        if (nextScrolled !== scrolledRef.current) {
          scrolledRef.current = nextScrolled;
          setScrolled(nextScrolled);
        }
        frameRef.current = null;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      /*
        Clear the id, not just the frame: this cleanup also runs on a locale
        switch, where the refs survive. A leftover id makes every later scroll
        bail out early and the header never returns to its pill state.
      */
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = null;
    };
  }, []);

  const moreActive =
    activeSection === "about" || activeSection === "contacts";

  return (
    <header
      // Exposed as an attribute so pages with a dark hero can restyle the
      // pre-scroll state from CSS (see globals.css).
      data-scrolled={scrolled ? "" : undefined}
      // Always transparent: at rest the page — or the hero's doors — shows straight
      // through, and the scrolled state puts its background on the pill instead.
      className="pointer-events-none sticky top-0 z-50 h-[60px] w-full"
    >
      <div
        className={`pointer-events-auto mx-auto flex transform-gpu items-center justify-between transition-[box-shadow,background-color,border-color,padding,max-width,border-radius] duration-150 ease-out ${
          scrolled
            ? // Liquid glass: a translucent pill that blurs and saturates whatever is
              // behind it, with a bright inset rim so it reads as a lens rather than
              // a flat panel.
              "mt-2 h-11 w-[calc(100%-1rem)] max-w-6xl rounded-full border border-white/45 bg-candle/55 px-3 shadow-[0_8px_28px_-10px_rgba(52,55,35,0.28)] ring-1 ring-inset ring-white/50 backdrop-blur-xl backdrop-saturate-150 md:w-[calc(100%-3rem)] md:px-4"
            : "h-[60px] w-full max-w-6xl px-5 md:px-8"
        }`}
      >
        <Link href="/" className="group flex h-full items-center gap-2 leading-none">
          <BrandMark className="h-7 w-4 text-primary transition-transform group-hover:-rotate-6" />
          <span className="font-display text-xl leading-none tracking-tight text-primary">
            {t("brand")}
          </span>
        </Link>

        <div className="hidden h-full items-center gap-2.5 lg:flex">
          {primaryNavLinks.map((link, index) => {
            const active = activeSection === link.key;
            return (
              <Fragment key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "true" : undefined}
                  className={navLinkClass(active)}
                  onClick={(event) => handleSectionNav(event, link.href)}
                >
                  {t(link.key)}
                </Link>
                {index < primaryNavLinks.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="size-1 shrink-0 rounded-full bg-current text-foreground/35"
                  />
                )}
              </Fragment>
            );
          })}
          <span
            aria-hidden="true"
            className="size-1 shrink-0 rounded-full bg-current text-foreground/35"
          />
          <NavigationMenu align="end" className="h-full flex-none">
            <NavigationMenuList className="h-full">
              <NavigationMenuItem className="flex h-full items-center">
                <NavigationMenuTrigger
                  className={cn(
                    "h-8 rounded-full bg-transparent px-2 hover:bg-primary/8 hover:text-primary data-open:bg-primary/8",
                    moreActive ? "text-primary" : "text-foreground/90",
                  )}
                >
                  {t("more")}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-56 p-1.5">
                  {secondaryNavLinks.map((link) => {
                    const Icon = link.key === "about" ? Info : MapPin;
                    const active = activeSection === link.key;

                    return (
                      <NavigationMenuLink
                        key={link.href}
                        render={
                          <Link
                            href={link.href}
                            onClick={(event) =>
                              handleSectionNav(event, link.href)
                            }
                          />
                        }
                        data-active={active ? "" : undefined}
                        className={cn(
                          "gap-3 px-3 py-2.5 font-medium",
                          active && "bg-primary/8 text-primary",
                        )}
                      >
                        <Icon className="text-primary" />
                        {t(link.key)}
                      </NavigationMenuLink>
                    );
                  })}
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="hidden h-full items-center gap-3 lg:flex">
          <LanguageSwitcher locale={locale} />
          <Button
            render={
              <Link
                href="/#kontakty"
                onClick={(event) => handleSectionNav(event, "/#kontakty")}
              />
            }
            nativeButton={false}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <CalendarPlus />
            {t("cta")}
          </Button>
        </div>

        <div className="flex h-full items-center gap-2 lg:hidden">
          <LanguageSwitcher locale={locale} />
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" aria-label={t("openMenu")} />
              }
            >
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-cream">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl text-primary">
                  {t("brand")}
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1 px-4">
                {navLinks.map((link) => {
                  const active = activeSection === link.key;
                  return (
                    <SheetClose
                      key={link.href}
                      render={
                        <Link
                          href={link.href}
                          aria-current={active ? "true" : undefined}
                          className={cn(
                            "rounded-md px-2 py-3 text-base font-medium transition-colors hover:bg-secondary hover:text-primary",
                            active
                              ? "bg-secondary text-primary"
                              : "text-foreground/80",
                          )}
                          onClick={(event) =>
                            handleSectionNav(event, link.href)
                          }
                        />
                      }
                    >
                      {t(link.key)}
                    </SheetClose>
                  );
                })}
                <SheetClose
                  render={
                    <Link
                      href="/#kontakty"
                      className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-3 text-center text-base font-semibold text-primary-foreground"
                      onClick={(event) =>
                        handleSectionNav(event, "/#kontakty")
                      }
                    />
                  }
                >
                  <CalendarPlus className="h-4 w-4" />
                  {t("cta")}
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
