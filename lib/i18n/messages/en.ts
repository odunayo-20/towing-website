import type { Dictionary } from "../dictionary";

const en: Dictionary = {
  meta: {
    title: "Towing & Roadside Assistance in {city} | Surać Towing",
    description:
      "Towing and roadside assistance in {city}: towing, jump-starts, tyre changes, fuel delivery, lockout help and recovery. HAK partner. Call Surać Towing.",
  },
  nav: {
    gallery: "Gallery",
    services: "Services",
    howItWorks: "How it works",
    contact: "Contact",
    help: "Help",
    about: "About us",
  },
  howItWorksPage: {
    meta: {
      title: "How roadside assistance works in {city} | Surać Towing",
      description:
        "Learn how to request towing and roadside assistance in {city}, what information to have ready, how to stay safe while waiting, and where to check HAK traffic updates.",
    },
    title: "How towing and roadside assistance work in {city}",
    intro:
      "Need roadside help in {city}? See what to expect when you call Surać Towing, what details to prepare, and what to do while you wait.",
    trafficInfo: {
      title: "Check current road conditions in Croatia",
      text: "HAK publishes official traffic updates and road conditions across Croatia. Check the latest report before continuing your journey.",
      linkLabel: "View HAK traffic report",
    },
  },
  header: {
    call: "Call",
    languageLabel: "Choose language",
    mainNavLabel: "Main navigation",
    menuLabel: "Menu",
    closeLabel: "Close",
  },
  hero: {
    hakBadge: "HAK roadside assistance partner",
    title: "Towing and roadside assistance in {city}",
    text: "Need a tow or roadside help? Call with your location and what happened, and we will confirm how we can help.",
    callCta: "Call now",
    imageAlt: "Surać tow truck carrying a damaged van along a coastal road",
    photoAlt: "Surać tow truck carrying an SUV along a coastal road",
    slider: {
      region: "Photos of our work",
      pause: "Pause slideshow",
      play: "Play slideshow",
      previous: "Previous photo",
      next: "Next photo",
      goTo: "Show photo {number}",
    },
  },
  services: {
    title: "What we do",
    intro: "From a simple breakdown to a vehicle stuck off the road.",
    items: {
      towing: {
        title: "Vehicle towing",
        text: "Transport to a garage or an address you choose.",
      },
      jumpStart: {
        title: "Battery jump-start",
        text: "We restart your engine when the battery is flat.",
      },
      tyreChange: {
        title: "Tyre change",
        text: "We fit your spare so you can drive on.",
      },
      fuel: {
        title: "Fuel delivery",
        text: "Enough fuel to reach the nearest station.",
      },
      lockout: {
        title: "Lockout help",
        text: "We open the vehicle when the keys are inside.",
      },
      recovery: {
        title: "Vehicle recovery",
        text: "Vehicles stuck in mud, snow or off the road.",
      },
    },
  },
  steps: {
    title: "How it works",
    intro: "Three steps, one phone call.",
    items: [
      {
        title: "Call us",
        text: "Tell us where you are and what happened.",
      },
      {
        title: "We confirm the details",
        text: "We confirm the service and send a driver to your location.",
      },
      {
        title: "The driver arrives",
        text: "We collect your vehicle and take it to the agreed destination.",
      },
    ],
    safety: {
      title: "While you wait",
      text: "Stay in a safe place, switch on your hazard lights and place a warning triangle. If anyone is hurt, call 112 first.",
    },
  },
  coverage: {
    title: "Where we work",
    text: "Surać Towing — {city}. Call and tell us your location; we will confirm whether we can assist there.",
    availabilityTitle: "Check availability",
    availabilityText: "Call to confirm whether we can assist right now.",
  },
  cta: {
    title: "Need roadside help?",
    text: "Call us and we will send a driver.",
  },
  servicesPage: {
    meta: {
      title: "Services – Surać Towing",
      description:
        "Towing, battery jump-start, tyre change, fuel delivery, lockout help and vehicle recovery. See what we do and call us.",
    },
    title: "Our services",
    intro:
      "Whatever stopped your vehicle, call us. Here is what we can help with.",
    indexLabel: "Services",
    allLink: "All services in detail",
    towingLinkLabel: "More about vehicle towing",
    serviceLinkLabel: "More about this service",
    detailsTitle: "What to expect",
    details: {
      towing:
        "We load your car, van or motorbike and take it to a garage, your home or another address you choose. Tell us the destination when you call.",
      jumpStart:
        "If your engine won’t start because the battery is flat, we come to you and try to start it on the spot. If it still won’t start, we can tow the vehicle.",
      tyreChange:
        "We fit your spare wheel at the roadside. If you have no spare or it is damaged, we can take the vehicle to a tyre shop.",
      fuel: "Ran out of fuel? We bring enough to get you to the nearest station. Tell us whether your vehicle runs on petrol or diesel.",
      lockout:
        "Keys locked inside or lost? We open the vehicle with care. We may ask you to show that the vehicle is yours.",
      recovery:
        "Stuck in mud, snow, a ditch or off the road? We pull the vehicle back onto solid ground and, if needed, tow it away.",
    },
    pricing: {
      title: "How the price is set",
      text: "Every job is different, so the price depends on the situation. Call us and we will tell you the price for your case.",
      factors: [
        { title: "Distance", text: "From your location to the destination." },
        { title: "Vehicle type", text: "Car, van, motorbike or truck." },
        { title: "Time", text: "When you need help: day, night or a holiday." },
        { title: "Equipment", text: "Whether a winch or other special equipment is needed." },
      ],
    },
  },
  helpPage: {
    meta: {
      title: "Help – Surać Towing",
      description:
        "What to tell us when you call, answers to common questions, and how to reach us any time.",
    },
    title: "Help",
    intro:
      "The fastest way to get help is to call us. These answers cover the most common questions.",
    checklist: {
      title: "What to tell us when you call",
      intro: "Having this ready saves time.",
      items: [
        "Where you are: address, road name, kilometre marker or a nearby landmark.",
        "Your vehicle: make, model, colour and number plate.",
        "What happened: won’t start, accident, flat tyre, out of fuel, locked out or stuck.",
        "Where the vehicle should go: a garage, your home or another address.",
        "A phone number we can reach you on.",
      ],
    },
    faq: {
      title: "Common questions",
      cost: {
        question: "How much will it cost?",
        answer:
          "The price depends on the distance, the vehicle, the time and any special equipment needed. Call us and we will tell you the price for your case.",
      },
      arrival: {
        question: "How quickly can you get to me?",
        answer:
          "It depends on where you are and on traffic. When you call, we tell you roughly when the driver will arrive.",
      },
      forSomeoneElse: {
        question: "Can I call for someone else?",
        answer:
          "Yes. Tell us exactly where the vehicle is and give us the phone number of the person waiting with it.",
      },
      waitingQuestion: "What should I do while I wait?",
      areaQuestion: "Do you work in my area?",
    },
  },
  aboutPage: {
    meta: {
      title: "About us – Surać Towing",
      description:
        "Who we are and how we work at Surać Towing, a towing and roadside help service.",
    },
    title: "About us",
    intro: "When your vehicle stops, we get it moving again or take it where it needs to go.",
    who: {
      title: "Who we are",
      paragraphs: [
        "Surać Towing is a towing and roadside help service. We handle breakdowns, accidents, flat tyres, empty tanks, lockouts and vehicles stuck off the road.",
        "Our approach is simple: answer the call, tell you clearly what we will do and what it will cost, and get to you.",
      ],
    },
    principles: {
      title: "What you can expect",
      intro: "What we commit to every time you call us.",
      items: {
        available: {
        title: "Reachable around the clock",
        text: "Breakdowns don’t keep office hours. You can call us day or night, on weekends and holidays.",
      },
        price: {
        title: "Price before we start",
        text: "Before we set off, we tell you what the job will cost.",
      },
        care: {
        title: "Care for your vehicle",
        text: "We treat your vehicle as if it were our own, from loading to handover.",
      },
        communication: {
        title: "Clear communication",
        text: "We tell you what we will do and roughly when we will arrive, without vague promises.",
      },
      },
    },
    servicesLink: "See all our services",
  },
  contactPage: {
    meta: {
      title: "Contact – Surać Towing",
      description:
        "Call Surać Towing, or write to us using the form for non-urgent questions.",
    },
    title: "Contact",
    intro: "For help on the road, call. For anything else, write to us.",
    channels: {
      phone: "Phone",
      email: "Email",
      whatsapp: "Message us on WhatsApp",
    },
    base: {
      title: "Our base",
      mapLink: "Open in Google Maps",
    },
    form: {
      title: "Send us a message",
      intro: "For quotes, business enquiries or questions about a past job. We reply by email or phone.",
      urgentNote: "Messages are not for emergencies. If you need help on the road now, please call.",
      name: "Name",
      email: "Email",
      phone: "Phone",
      optional: "optional",
      message: "Message",
      privacy: "We use your details only to reply to your message.",
      privacyLink: "Privacy policy",
      submit: "Send message",
      submitting: "Sending…",
      successTitle: "Message sent",
      successText: "Thank you. We will get back to you as soon as we can.",
      sendAnother: "Send another message",
      errors: {
        nameRequired: "Please enter your name.",
        emailInvalid: "Please enter a valid email address.",
        phoneInvalid: "Please enter a valid phone number, or leave it empty.",
        messageShort: "Please write at least 10 characters.",
        messageLong: "Please keep your message under 2,000 characters.",
        rateLimited: "Too many messages from your connection. Please try again in a few minutes, or call us.",
        unavailable: "The form is not available right now. Please call us instead.",
        failed: "Your message could not be sent. Please try again, or call us.",
      },
    },
  },
  gallery: {
    meta: {
      title: "Gallery – Surać Towing",
      description: "Photos of Surać Towing’s trucks, recovery operations, and roadside assistance around Zadar.",
    },
    title: "Our trucks at work",
    intro: "A closer look at our flatbed fleet, roadside assistance, and vehicle recoveries across Zadar and Dalmatia.",
    categories: {
      all: "All photos",
      towing: "Towing & Transport",
      recovery: "Recovery & Winch",
      roadside: "Roadside Assistance",
    },
    lightbox: {
      close: "Close photo",
      previous: "Previous photo",
      next: "Next photo",
      counter: "{current} / {total}",
    },
    photos: {
      truckCoast: {
        alt: "Surać tow truck carrying a damaged van along a coastal road",
        title: "Coastal van transport",
        location: "Zadar Coast",
      },
      fleetHighway: {
        alt: "Yellow Surać flatbed tow truck transporting a silver sedan on the A1 highway at sunset near Maslenica bridge",
        title: "A1 highway vehicle transport",
        location: "A1 Dalmatina · Maslenica",
      },
      nightRecovery: {
        alt: "Surać flatbed tow truck with amber beacons winching a car onto the tilted bed at night on a coastal road",
        title: "Nighttime coastal recovery",
        location: "D8 Coastal Road",
      },
      winchRecovery: {
        alt: "Yellow flatbed tow truck recovering a white SUV from a rocky gravel roadside in Dalmatia",
        title: "Off-shoulder winch recovery",
        location: "Zadar Hinterland",
      },
      roadsideBattery: {
        alt: "Roadside technician jump-starting a blue car battery with a portable booster pack in a sunny Zadar parking lot",
        title: "On-site battery jump-start",
        location: "Zadar",
      },
      urbanTowing: {
        alt: "Yellow flatbed tow truck securing a grey SUV with wheel straps along the stone quayside near the Zadar ferry port",
        title: "Port & city-centre loading",
        location: "Zadar Ferry Port",
      },
    },
  },
  shareLocation: {
    button: "Share my location",
    locating: "Finding your location…",
    hint: "Send us your exact position by text message or WhatsApp.",
    found: "Your location is ready to send",
    accuracy: "Accurate to about {meters} m.",
    viewMap: "Check on map",
    sms: "Send by SMS",
    whatsapp: "Send on WhatsApp",
    message: "Hello, I need roadside help. My location: {link}",
    denied: "Location access is blocked. Allow it in your browser settings, or call us and describe where you are.",
    unavailable: "We could not find your location. Call us and tell us a nearby landmark, road name or kilometre marker.",
  },
  bookingPage: {
    meta: {
      title: "Book a planned vehicle transport – Surać Towing",
      description: "Request a planned vehicle transport from Surać Towing: tell us the vehicle, pickup, destination and date, and we will get back to you to confirm.",
    },
    title: "Book a planned transport",
    intro: "Moving a vehicle that isn’t an emergency? Tell us what, where and when, and we will get back to you to confirm the details and price.",
    note: "This form is for planned transport only. If you need help on the road now, call us.",
    promo: {
      title: "Planned transport?",
      text: "Moving a vehicle to a garage or a new address? Book it online and we will get back to you to confirm.",
      link: "Book a transport",
    },
    form: {
      name: "Name",
      phone: "Phone",
      email: "Email",
      vehicle: "Vehicle",
      vehicleHint: "e.g. Volkswagen Golf, van or motorbike",
      pickup: "Pickup address",
      destination: "Destination address",
      date: "Preferred date",
      notes: "Notes",
      notesHint: "Preferred time, whether the vehicle runs, anything else we should know",
      privacy: "We use your details only to arrange this transport.",
      submit: "Send booking request",
      successTitle: "Request sent",
      successText: "Thank you. We will get back to you to confirm the details and price.",
      sendAnother: "Send another request",
      errors: {
        nameRequired: "Please enter your name.",
        phoneRequired: "Please enter a phone number we can call you on.",
        emailInvalid: "Please enter a valid email address, or leave it empty.",
        vehicleRequired: "Please tell us which vehicle needs moving.",
        pickupRequired: "Please enter the pickup address.",
        destinationRequired: "Please enter the destination address.",
        dateInvalid: "Please choose today or a later date.",
        notesLong: "Please keep your notes under 1,000 characters.",
      },
    },
  },
  requestPage: {
    meta: {
      title: "Request a tow online – Surać Towing",
      description: "Request towing or roadside help online: tell us where the vehicle is and what happened, and we call you back to confirm the price and arrival.",
    },
    title: "Request a tow",
    intro: "Five short steps. We call you back to confirm the price and when we can be there.",
    stepLabel: "Step {current} of {total}",
    back: "Back",
    continue: "Continue",
    change: "Change",
    loading: "Loading the form…",
    steps: {
      pickup: "Where is the vehicle?",
      details: "What happened?",
      destination: "Where should we take it?",
      contact: "How can we reach you?",
      review: "Check and send",
    },
    pickup: {
      address: "Address or location",
      addressHint: "Street and town, or the road and the nearest landmark or kilometre marker.",
      note: "Landmark, lane or floor",
      useLocation: "Use my location",
      locating: "Finding your location…",
      locationDenied: "Location access is turned off. Type the address, or allow location for this site in your browser settings.",
      locationUnavailable: "Your location could not be found. Type the address instead.",
      accuracyWarning: "Your location is only accurate to about {meters} m. Move the map so the pin is on your vehicle.",
      lookingUp: "Finding the address…",
    },
    search: {
      searching: "Searching…",
      results: "{count} addresses found. Use the arrow keys to choose.",
      noResults: "No address found. Check the spelling, or describe the place in your own words.",
      failed: "Address search is not working right now. Type the address in your own words.",
    },
    map: {
      pickLabel: "Map: move it so the pin is on your vehicle",
      viewLabel: "Map of the pickup and destination",
      pinHint: "Move the map to put the pin on your vehicle",
      unavailable: "The map could not load. Type the address instead.",
      pickup: "Pickup",
      destination: "Destination",
    },
    start: {
      title: "Request a tow online",
      submit: "Continue",
      note: "No payment online. We call you back to confirm the price.",
    },
    details: {
      situationLabel: "What happened",
      situations: {
        wontStart: "Won’t start",
        accident: "Accident",
        flatTyre: "Flat tyre",
        outOfFuel: "Out of fuel",
        lockedOut: "Locked out",
        stuck: "Stuck or off the road",
      },
      vehicleLabel: "Your vehicle",
      vehicles: {
        car: "Car",
        van: "Van or SUV",
        motorbike: "Motorbike",
        truck: "Truck",
      },
      plate: "Plate number",
      accidentWarning: "If anyone is hurt, call 112 first.",
    },
    destination: {
      kinds: {
        advise: {
          title: "Not sure yet",
          text: "We suggest a garage when we call you.",
        },
        address: {
          title: "To an address",
          text: "A garage, your home or another place.",
        },
      },
      address: "Destination address",
    },
    contact: {
      name: "Name",
      phone: "Phone",
      phoneHint: "We call this number to confirm the request.",
      email: "Email",
      payment: "Payment",
      payments: {
        cash: "Cash to the driver",
        card: "Card to the driver",
      },
      cashOnly: "You pay the driver in cash on site. There is no online payment.",
      notes: "Anything else we should know",
    },
    review: {
      priceNote: "There is no online payment. We confirm the price and arrival time when we call you back.",
      privacy: "We use these details only to handle this request.",
      submit: "Send request",
    },
    success: {
      title: "Request received",
      text: "Your request number is #{reference}. We will call you back on {phone}.",
      urgent: "If it is urgent or you are in danger, call us now.",
      newRequest: "Start a new request",
      track: "Follow your request",
    },
    tracking: {
      title: "Your request #{reference}",
      autoUpdate: "This page updates by itself.",
      callPrompt: "Questions, or has something changed? Call us.",
      emailLink: "Follow your request:",
      emailCall: "Questions? Call us:",
      labels: {
        pickup: "Pickup",
        vehicle: "Vehicle",
        driver: "Driver",
        price: "Agreed price",
        requested: "Requested",
      },
      statuses: {
        new: { title: "Request received", text: "We have your request. We will call you back to confirm the price." },
        assigned: { title: "Driver assigned", text: "A driver has been assigned to your request." },
        en_route: { title: "Driver on the way", text: "Your driver is on the way to you." },
        arrived: { title: "Driver has arrived", text: "Your driver has arrived at the pickup location." },
        completed: { title: "Job complete", text: "The job is complete. Thank you for choosing us." },
        cancelled: { title: "Request cancelled", text: "This request has been cancelled. If you still need help, call us." },
      },
    },
    errors: {
      pickupRequired: "Please enter where the vehicle is.",
      situationRequired: "Please choose what happened.",
      vehicleRequired: "Please choose your vehicle type.",
      destinationRequired: "Please enter the destination address, or choose “Not sure yet”.",
      textLong: "This is too long. Please shorten it.",
      nameRequired: "Please enter your name.",
      phoneRequired: "Please enter a phone number we can call you on.",
      emailInvalid: "Please enter a valid email address, or leave it empty.",
      paymentRequired: "Please choose how you will pay.",
    },
  },
  privacyPage: {
    meta: {
      title: "Privacy policy – Surać Towing",
      description: "How Surać Towing handles personal data on this website: contact form, hosting, statistics and your rights.",
    },
    title: "Privacy policy",
    intro: "What personal data this website processes, why, and what rights you have.",
    sections: [
      {
        title: "Who is responsible",
        paragraphs: [
          "{name}, {city}, Croatia, is responsible for the personal data processed on this website. You can reach us by phone at {phone}.",
        ],
      },
      {
        title: "Online tow request",
        paragraphs: [
          "When you send a tow request, we receive and store your name, phone number, email address (if you give it), the pickup address and map position, the vehicle and what happened, the destination, your notes and the language of the page. They are saved in a database (Neon) and we are told by email through Resend. We use them to call you back, send help and keep a record of the job. The legal basis is your request (Art. 6(1)(b) GDPR) and our legal duty to keep accounting records (Art. 6(1)(c) GDPR). We keep a request as long as the job and our accounting and legal duties require.",
          "If you tap “Use my location”, your position is found on your device and is saved with your request only if you send it. When you move the map or type an address, the text or position is sent to our server, which asks the Photon address service (komoot) to find places. Photon does not receive your IP address.",
        ],
      },
      {
        title: "Emails about your request",
        paragraphs: [
          "If you give an email address, we send you a confirmation and a message each time the status of your request changes, with a link to a page that shows its status. These emails are sent through Resend. The link contains a long random code and anyone who has the link can open the page, so do not share it.",
        ],
      },
      {
        title: "Maps",
        paragraphs: [
          "Maps are shown with MapLibre, using map tiles from OpenFreeMap. Your browser loads the tiles directly from OpenFreeMap, which therefore receives your IP address and the area you look at. Maps load only on pages that show a map.",
        ],
      },
      {
        title: "Staff and business accounts",
        paragraphs: [
          "Our staff and business customers sign in to private areas. We store name, email address, a hashed password (never the password itself), the company, and who changed what on a job. Signing in sets one cookie that keeps you signed in for until 30 minutes of inactivity; it is needed for the sign-in to work. To limit password guessing, a record of sign-in attempts, made from a one-way code of your IP address and email, is kept for a few minutes.",
        ],
      },
      {
        title: "Contact form",
        paragraphs: [
          "When you send a message, we receive your name, email address, phone number (if you give it), your message and the language of the page you used. The form sends this to us by email through Resend, an email delivery service. It is not saved in a database on this website.",
          "We use these details only to reply to you. The legal basis is your request (Art. 6(1)(b) GDPR) and our legitimate interest in answering enquiries (Art. 6(1)(f) GDPR). We keep messages only as long as we need them to handle your request, unless the law requires us to keep them longer.",
        ],
      },
      {
        title: "Phone calls",
        paragraphs: [
          "When you call us, we see your phone number and use the details you give us, such as your location and vehicle, to help you.",
        ],
      },
      {
        title: "Transport booking form",
        paragraphs: [
          "When you book a planned transport, we receive your name, phone number, email address (if you give it), the vehicle, the pickup and destination addresses, your preferred date and any notes. It is sent and used in the same way as contact form messages: only to arrange the transport, and it is not saved in a database on this website.",
        ],
      },
      {
        title: "Sharing your location",
        paragraphs: [
          "If you tap “Share my location”, your browser asks for your permission and finds your position on your device. This website does not receive or store your location: it is only added to a text or WhatsApp message that you then choose to send us.",
        ],
      },
      {
        title: "WhatsApp",
        paragraphs: [
          "If you message us on WhatsApp, WhatsApp processes the message under its own privacy policy. We see your phone number and what you send, and use it only to help you.",
        ],
      },
      {
        title: "Hosting and security",
        paragraphs: [
          "This website is hosted by Vercel. Like any web server, it processes your IP address and technical details of each request to deliver pages and keep the site secure. To limit abuse of the contact form, your IP address is held briefly in server memory and is not stored.",
        ],
      },
      {
        title: "Statistics",
        paragraphs: [
          "We count visits to this website in our own database to see which pages and buttons are used and how fast pages load. No cookies are set, your IP address and name are not stored, and nothing is shared with other companies: each browser tab gets a random number that is gone when you close it. Nothing is recorded if your browser sends Do Not Track. These figures are deleted after 180 days.",
        ],
      },
      {
        title: "Cookies",
        paragraphs: [
          "This website does not use cookies for visitors. Only the private staff and business areas set one cookie that keeps you signed in.",
        ],
      },
      {
        title: "Transfers outside the EU",
        paragraphs: [
          "Vercel and Resend may process data outside the European Union. Such transfers rely on the safeguards required by the GDPR, such as the European Commission’s standard contractual clauses.",
        ],
      },
      {
        title: "Fonts and links to other websites",
        paragraphs: [
          "Fonts are served from this website, so no data is sent to font providers. Other websites we link to, such as HAK, have their own privacy policies.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "You have the right to access, correct or delete your data, to restrict or object to its processing, and to data portability. To use these rights, call us at {phone}.",
          "You can also lodge a complaint with the Croatian Personal Data Protection Agency (AZOP) at azop.hr.",
        ],
      },
    ],
  },
  footer: {
    rights: "All rights reserved.",
    languages: "Language",
    pagesTitle: "Pages",
    privacy: "Privacy policy",
    reviews: "Our reviews on Google",
  },
};

export default en;
