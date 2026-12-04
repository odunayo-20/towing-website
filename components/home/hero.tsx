import { BadgeCheck, MapPin } from "lucide-react";
import Link from "next/link";

import { CallButton } from "@/components/call-button";
import { HeroCarousel, type HeroSlide } from "@/components/home/hero-carousel";
import { buttonVariants } from "@/components/ui/button";
import { principleIcons, visiblePrincipleKeys } from "@/components/principles";
import { business } from "@/lib/business";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary";
import { galleryPhotos } from "@/lib/gallery";
import truckPhoto from "@/public/images/hero-tow-truck.webp";

/** The hero photos after the first one come from the gallery, so their descriptions are already translated. */
const galleryHeroIds = ["fleetHighway", "nightRecovery", "winchRecovery"] as const;

export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary;
  const principles = dictionary.aboutPage.principles.items;
  const title = hero.title.replace("{city}", business.city);
  const text = hero.text.replace("{city}", business.city);

  const slides: HeroSlide[] = [
    { image: truckPhoto, alt: hero.photoAlt, position: "85% 50%" },
    ...galleryHeroIds.map((id) => ({
      image: galleryPhotos.find((photo) => photo.id === id)!.image,
      alt: dictionary.gallery.photos[id].alt,
      position: "50% 50%",
    })),
  ];

  return (
    <section className="bg-ink text-ink-foreground">
      <div className="relative isolate flex min-h-[80vh] items-center">
        {/* The photo fills the whole hero; a dark wash keeps the text readable on top of it. */}
        <HeroCarousel slides={slides} labels={hero.slider} />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-ink/70 lg:bg-transparent lg:bg-linear-to-r lg:from-ink lg:via-ink/85 lg:via-45% lg:to-ink/0"
        />

        <div className="mx-auto w-full max-w-6xl px-4 pt-14 pb-24 sm:px-6 lg:pt-20 lg:pb-28">
          <div className="flex max-w-2xl flex-col items-start gap-6">
            <p className="text-sm font-bold tracking-[0.25em] text-primary uppercase">{business.name}</p>

            <h1 className="text-balance text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-ink-foreground/85">{text}</p>

            {/* Calling stays first: it is the fastest way to get help. */}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <CallButton prominent size="xl" className="w-full sm:w-auto">
                {hero.callCta}
                <span className="font-bold">{business.phone.display}</span>
              </CallButton>
              <Link
                href={`/${locale}/request`}
                className={buttonVariants({ variant: "inverse", size: "xl", className: "w-full bg-ink/60 backdrop-blur-sm sm:w-auto" })}
              >
                {dictionary.requestPage.start.title}
              </Link>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <li className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4 text-primary" />
                {business.city}
              </li>
              {business.hakPartner ? (
                <li className="inline-flex items-center gap-2">
                  <BadgeCheck aria-hidden="true" className="size-4 text-primary" />
                  {hero.hakBadge}
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </div>

      {/* Trust strip: the same commitments as the About page, in short form. */}
      <div className="border-t border-ink-foreground/10">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-5 px-4 py-6 sm:px-6 lg:grid-cols-4">
          {visiblePrincipleKeys.map((key) => {
            const Icon = principleIcons[key];
            return (
              <li key={key} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-raised text-primary"
                >
                  <Icon className="size-5" />
                </span>
                <span className="text-sm font-semibold leading-snug sm:text-base">
                  {principles[key].title}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
