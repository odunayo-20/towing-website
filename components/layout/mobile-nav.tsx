"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Locale } from "@/lib/i18n/config";

import { LanguageLinks } from "./language-links";

export interface NavLink {
  href: string;
  label: string;
}

interface MobileNavProps {
  locale: Locale;
  links: NavLink[];
  /** The call to action shown after the pages, set apart as a button. */
  booking: NavLink;
  labels: { menu: string; close: string; mainNav: string; languages: string };
}

/** Menu for screens below `lg`, where the inline navigation is hidden. */
export function MobileNav({ locale, links, booking, labels }: MobileNavProps) {
  return (
    <Sheet>
      <SheetTrigger
        className={buttonVariants({ variant: "inverse", size: "touch" })}
      >
        <Menu aria-hidden="true" />
        {labels.menu}
      </SheetTrigger>
      <SheetContent
        showCloseButton={false}
        className="gap-6 border-ink-foreground/10 bg-ink p-5 text-ink-foreground"
      >
        <div className="flex items-center justify-between">
          <SheetTitle className="text-lg font-bold text-ink-foreground">
            {labels.menu}
          </SheetTitle>
          <SheetClose
            aria-label={labels.close}
            className={buttonVariants({ variant: "inverse", size: "touch" })}
          >
            <X aria-hidden="true" />
          </SheetClose>
        </div>

        <nav aria-label={labels.mainNav}>
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <SheetClose
                  nativeButton={false}
                  render={<Link href={link.href} />}
                  className="flex min-h-12 items-center border-b border-ink-foreground/10 text-lg font-semibold"
                >
                  {link.label}
                </SheetClose>
              </li>
            ))}
          </ul>
          <SheetClose
            nativeButton={false}
            render={<Link href={booking.href} />}
            className="mt-5 flex min-h-12 items-center justify-center rounded-full border border-primary/60 px-5 text-base font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {booking.label}
          </SheetClose>
        </nav>

        <LanguageLinks locale={locale} label={labels.languages} />
      </SheetContent>
    </Sheet>
  );
}
