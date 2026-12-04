"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export interface HeroSlide {
  image: StaticImageData;
  alt: string;
  /** Where the photo is anchored when it is cropped to the hero. */
  position?: string;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
  labels: { region: string; pause: string; play: string; previous: string; next: string; goTo: string };
}

const AUTOPLAY_MS = 6000;

/**
 * The hero's photos: they fade into one another, with dots, previous/next and a
 * pause button. It stays still for visitors who ask their device for less motion.
 */
export function HeroCarousel({ slides, labels }: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const playing = !paused && !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
    // Restarting on every change gives each photo its full time, also after a manual click.
  }, [playing, active, slides.length]);

  const step = (by: number) => setActive((index) => (index + by + slides.length) % slides.length);

  return (
    <>
      {slides.map((slide, index) => (
        <Image
          key={slide.image.src}
          src={slide.image}
          alt={slide.alt}
          aria-hidden={index !== active}
          fill
          priority={index === 0}
          placeholder="blur"
          sizes="100vw"
          className={cn(
            "-z-20 object-cover motion-safe:transition-opacity motion-safe:duration-700",
            index === active ? "opacity-100" : "opacity-0",
          )}
          style={{ objectPosition: slide.position ?? "70% 50%" }}
        />
      ))}

      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={labels.region}
        className="absolute inset-x-0 bottom-6 z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.image.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={labels.goTo.replace("{number}", String(index + 1))}
              aria-current={index === active}
              // A tall hit area around a thin bar, so it is easy to tap.
              className="group flex h-10 items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all",
                  index === active ? "w-12 bg-primary" : "w-6 bg-ink-foreground/40 group-hover:bg-ink-foreground/70",
                )}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ControlButton label={playing ? labels.pause : labels.play} onClick={() => setPaused(playing)}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </ControlButton>
          <ControlButton label={labels.previous} onClick={() => step(-1)}>
            <ChevronLeft aria-hidden="true" />
          </ControlButton>
          <ControlButton label={labels.next} onClick={() => step(1)}>
            <ChevronRight aria-hidden="true" />
          </ControlButton>
        </div>
      </div>
    </>
  );
}

function ControlButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex size-11 items-center justify-center rounded-full border border-ink-foreground/30 bg-ink/60 text-ink-foreground backdrop-blur-sm transition-colors outline-none hover:bg-ink focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-5"
    >
      {children}
    </button>
  );
}
