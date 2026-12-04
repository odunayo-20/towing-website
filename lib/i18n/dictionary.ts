import type { JobStatus } from "@/lib/admin/options";
import type { BookingFieldError } from "@/lib/booking/schema";
import type { ServiceKey } from "@/lib/business";
import type { GalleryCategory, GalleryPhotoId } from "@/lib/gallery";
import type { ContactFieldError } from "@/lib/contact/schema";
import type {
  DestinationKind,
  PaymentMethod,
  Situation,
  VehicleType,
} from "@/lib/tow-request/options";
import type { TowRequestFieldError } from "@/lib/tow-request/schema";

import type { Locale } from "./config";

interface TitledText {
  title: string;
  text: string;
}

interface QuestionAnswer {
  question: string;
  answer: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    gallery: string;
    services: string;
    howItWorks: string;
    help: string;
    about: string;
    contact: string;
  };
  howItWorksPage: {
    meta: { title: string; description: string };
    title: string;
    intro: string;
    trafficInfo: TitledText & { linkLabel: string };
  };
  header: {
    call: string;
    languageLabel: string;
    mainNavLabel: string;
    menuLabel: string;
    closeLabel: string;
  };
  hero: {
    hakBadge: string;
    title: string;
    text: string;
    callCta: string;
    imageAlt: string;
    /** Describes the photo at the top of the home page. */
    photoAlt: string;
    slider: { region: string; pause: string; play: string; previous: string; next: string; goTo: string };
  };
  services: {
    title: string;
    intro: string;
    items: Record<ServiceKey, TitledText>;
  };
  steps: {
    title: string;
    intro: string;
    items: [TitledText, TitledText, TitledText];
    safety: TitledText;
  };
  coverage: {
    title: string;
    /** Contains a `{city}` placeholder replaced with the business city. */
    text: string;
    availabilityTitle: string;
    availabilityText: string;
  };
  cta: { title: string; text: string };
  servicesPage: {
    meta: { title: string; description: string };
    title: string;
    intro: string;
    indexLabel: string;
    /** Link text on the home page pointing to this page. */
    allLink: string;
    /** Link from the how-it-works page to the towing page. */
    towingLinkLabel: string;
    /** Link from each service on the services page to its own page. */
    serviceLinkLabel: string;
    /** Heading above a service page's detail text. */
    detailsTitle: string;
    details: Record<ServiceKey, string>;
    pricing: {
      title: string;
      text: string;
      factors: [TitledText, TitledText, TitledText, TitledText];
    };
  };
  helpPage: {
    meta: { title: string; description: string };
    title: string;
    intro: string;
    checklist: { title: string; intro: string; items: string[] };
    faq: {
      title: string;
      cost: QuestionAnswer;
      arrival: QuestionAnswer;
      forSomeoneElse: QuestionAnswer;
      /** Answered with `steps.safety.text`, so the advice lives in one place. */
      waitingQuestion: string;
      /** Answered with `coverage.text`. */
      areaQuestion: string;
    };
  };
  aboutPage: {
    meta: { title: string; description: string };
    title: string;
    intro: string;
    who: { title: string; paragraphs: [string, string] };
    principles: {
      title: string;
      intro: string;
      /** `available` is only shown when `business.openAllHours` is true. */
      items: Record<"available" | "price" | "care" | "communication", TitledText>;
    };
    servicesLink: string;
  };
  contactPage: {
    meta: { title: string; description: string };
    title: string;
    intro: string;
    /** `whatsapp` is the link text, shown only when `business.whatsapp` is true. */
    channels: { phone: string; email: string; whatsapp: string };
    base: { title: string; mapLink: string };
    form: {
      title: string;
      intro: string;
      urgentNote: string;
      name: string;
      email: string;
      phone: string;
      optional: string;
      message: string;
      privacy: string;
      /** Link text to the privacy page, shown after `privacy`. */
      privacyLink: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successText: string;
      sendAnother: string;
      errors: Record<ContactFieldError, string> & {
        rateLimited: string;
        unavailable: string;
        failed: string;
      };
    };
  };
  gallery: {
    meta: { title: string; description: string };
    title: string;
    intro: string;
    categories: Record<GalleryCategory, string>;
    lightbox: {
      close: string;
      previous: string;
      next: string;
      /** Contains `{current}` and `{total}` placeholders. */
      counter: string;
    };
    /** Alt text, title, and location for each photo in `lib/gallery.ts`. */
    photos: Record<
      GalleryPhotoId,
      { alt: string; title: string; location: string }
    >;
  };
  shareLocation: {
    button: string;
    locating: string;
    hint: string;
    found: string;
    /** Contains a `{meters}` placeholder. */
    accuracy: string;
    viewMap: string;
    sms: string;
    whatsapp: string;
    /** The message sent to the business; contains a `{link}` placeholder. */
    message: string;
    denied: string;
    unavailable: string;
  };
  bookingPage: {
    meta: { title: string; description: string };
    title: string;
    intro: string;
    note: string;
    /** Pointer to the booking page from other pages. */
    promo: { title: string; text: string; link: string };
    form: {
      name: string;
      phone: string;
      email: string;
      vehicle: string;
      vehicleHint: string;
      pickup: string;
      destination: string;
      date: string;
      notes: string;
      notesHint: string;
      privacy: string;
      submit: string;
      successTitle: string;
      successText: string;
      sendAnother: string;
      errors: Record<BookingFieldError, string>;
    };
  };
  requestPage: {
    meta: { title: string; description: string };
    title: string;
    intro: string;
    /** Contains `{current}` and `{total}` placeholders. */
    stepLabel: string;
    back: string;
    continue: string;
    /** Link from the summary back to one step. */
    change: string;
    loading: string;
    steps: Record<"pickup" | "details" | "destination" | "contact" | "review", string>;
    pickup: {
      address: string;
      addressHint: string;
      note: string;
      useLocation: string;
      locating: string;
      locationDenied: string;
      locationUnavailable: string;
      /** Contains a `{meters}` placeholder. */
      accuracyWarning: string;
      lookingUp: string;
    };
    /** Status of the address suggestions under an address field. */
    search: {
      searching: string;
      /** Contains a `{count}` placeholder. */
      results: string;
      noResults: string;
      failed: string;
    };
    map: {
      /** Names the map region while the customer places the pin. */
      pickLabel: string;
      /** Names the map region while it only shows the chosen places. */
      viewLabel: string;
      pinHint: string;
      unavailable: string;
      pickup: string;
      destination: string;
    };
    /** The first questions of the flow, on the home page. */
    start: { title: string; submit: string; note: string };
    details: {
      situationLabel: string;
      situations: Record<Situation, string>;
      vehicleLabel: string;
      vehicles: Record<VehicleType, string>;
      plate: string;
      accidentWarning: string;
    };
    destination: {
      kinds: Record<DestinationKind, TitledText>;
      address: string;
    };
    contact: {
      name: string;
      phone: string;
      phoneHint: string;
      email: string;
      payment: string;
      payments: Record<PaymentMethod, string>;
      /** Shown instead of the choice while only cash is offered. */
      cashOnly: string;
      notes: string;
    };
    review: {
      priceNote: string;
      privacy: string;
      submit: string;
    };
    success: {
      title: string;
      /** Contains `{reference}` and `{phone}` placeholders. */
      text: string;
      urgent: string;
      newRequest: string;
      /** Link to the customer's status page. */
      track: string;
    };
    /** The customer's status page, and the wording of the emails sent about a request. */
    tracking: {
      /** Contains `{reference}`. */
      title: string;
      autoUpdate: string;
      callPrompt: string;
      emailLink: string;
      emailCall: string;
      labels: { pickup: string; vehicle: string; driver: string; price: string; requested: string };
      statuses: Record<JobStatus, { title: string; text: string }>;
    };
    errors: Record<TowRequestFieldError, string>;
  };
  privacyPage: {
    meta: { title: string; description: string };
    title: string;
    intro: string;
    /** Paragraphs may contain `{name}`, `{city}` and `{phone}` placeholders. */
    sections: { title: string; paragraphs: string[] }[];
  };
  footer: {
    rights: string;
    languages: string;
    pagesTitle: string;
    privacy: string;
    /** Link text to Google reviews, shown only when `business.googleReviewsUrl` is set. */
    reviews: string;
  };
}

const loaders: Record<Locale, () => Promise<{ default: Dictionary }>> = {
  hr: () => import("./messages/hr"),
  en: () => import("./messages/en"),
  de: () => import("./messages/de"),
  it: () => import("./messages/it"),
  cs: () => import("./messages/cs"),
  pl: () => import("./messages/pl"),
  sl: () => import("./messages/sl"),
  es: () => import("./messages/es"),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return (await loaders[locale]()).default;
}
