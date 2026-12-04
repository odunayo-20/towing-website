import type { Dictionary } from "../dictionary";

const pl: Dictionary = {
  meta: {
    title: "Holowanie i pomoc drogowa — {city} | Surać Towing",
    description:
      "Holowanie i pomoc drogowa — {city}: rozruch akumulatora, wymiana opony, paliwo, otwieranie i wydobywanie pojazdów. Partner HAK. Zadzwoń do Surać Towing.",
  },
  nav: {
    gallery: "Galeria",
    services: "Usługi",
    howItWorks: "Jak to działa",
    contact: "Kontakt",
    help: "Pomoc",
    about: "O nas",
  },
  howItWorksPage: {
    meta: {
      title: "Jak działa pomoc drogowa — {city} | Surać Towing",
      description:
        "Dowiedz się, jak zamówić holowanie i pomoc drogową, jakie informacje przygotować, jak zadbać o bezpieczeństwo podczas oczekiwania i gdzie sprawdzić komunikaty HAK.",
    },
    title: "Jak działa holowanie i pomoc drogowa — {city}",
    intro:
      "Potrzebujesz pomocy drogowej? Sprawdź, czego się spodziewać po telefonie do Surać Towing, jakie informacje przygotować i co robić podczas oczekiwania.",
    trafficInfo: {
      title: "Sprawdź aktualną sytuację na drogach w Chorwacji",
      text: "HAK publikuje oficjalne komunikaty drogowe i informacje o warunkach na drogach w Chorwacji. Przed dalszą podróżą sprawdź najnowszy raport.",
      linkLabel: "Zobacz komunikat drogowy HAK",
    },
  },
  header: {
    call: "Zadzwoń",
    languageLabel: "Wybierz język",
    mainNavLabel: "Nawigacja główna",
    menuLabel: "Menu",
    closeLabel: "Zamknij",
  },
  hero: {
    hakBadge: "Partner pomocy drogowej HAK",
    title: "Holowanie i pomoc drogowa — {city}",
    text: "Potrzebujesz holowania lub pomocy drogowej? Zadzwoń, podaj swoją lokalizację i opisz sytuację — sprawdzimy, jak możemy pomóc.",
    callCta: "Zadzwoń teraz",
    imageAlt: "Laweta Surać przewożąca uszkodzonego busa nadmorską drogą",
    photoAlt: "Laweta Surać przewożąca SUV-a nadmorską drogą",
    slider: {
      region: "Zdjęcia naszej pracy",
      pause: "Wstrzymaj pokaz slajdów",
      play: "Uruchom pokaz slajdów",
      previous: "Poprzednie zdjęcie",
      next: "Następne zdjęcie",
      goTo: "Pokaż zdjęcie {number}",
    },
  },
  services: {
    title: "Czym się zajmujemy",
    intro: "Od zwykłej awarii po pojazd utknięty poza drogą.",
    items: {
      towing: {
        title: "Holowanie pojazdu",
        text: "Transport do warsztatu lub pod wskazany adres.",
      },
      jumpStart: {
        title: "Uruchamianie na kable",
        text: "Uruchamiamy silnik, gdy akumulator jest rozładowany.",
      },
      tyreChange: {
        title: "Wymiana opony",
        text: "Zakładamy koło zapasowe, abyś mógł jechać dalej.",
      },
      fuel: {
        title: "Dostawa paliwa",
        text: "Dowozimy tyle paliwa, by dojechać do najbliższej stacji.",
      },
      lockout: {
        title: "Otwieranie pojazdu",
        text: "Otwieramy samochód, gdy klucze zostały w środku.",
      },
      recovery: {
        title: "Wydobywanie pojazdu",
        text: "Pojazdy utknięte w błocie, śniegu lub poza drogą.",
      },
    },
  },
  steps: {
    title: "Jak to działa",
    intro: "Trzy kroki, jeden telefon.",
    items: [
      {
        title: "Zadzwoń do nas",
        text: "Powiedz, gdzie jesteś i co się stało.",
      },
      {
        title: "Ustalamy szczegóły",
        text: "Potwierdzamy usługę i wysyłamy kierowcę na miejsce.",
      },
      {
        title: "Kierowca przyjeżdża",
        text: "Zabieramy pojazd i wieziemy go we wskazane miejsce.",
      },
    ],
    safety: {
      title: "W oczekiwaniu na pomoc",
      text: "Zostań w bezpiecznym miejscu, włącz światła awaryjne i ustaw trójkąt ostrzegawczy. Jeśli ktoś jest ranny, najpierw zadzwoń pod numer 112.",
    },
  },
  coverage: {
    title: "Gdzie działamy",
    text: "Surać Towing — {city}. Podaj nam swoją lokalizację; sprawdzimy, czy możemy tam pomóc.",
    availabilityTitle: "Sprawdź dostępność",
    availabilityText: "Zadzwoń, aby potwierdzić, czy możemy pomóc w tej chwili.",
  },
  cta: {
    title: "Potrzebujesz pomocy drogowej?",
    text: "Zadzwoń, a wyślemy kierowcę.",
  },
  servicesPage: {
    meta: {
      title: "Usługi – Surać Towing",
      description:
        "Holowanie, uruchamianie na kable, wymiana opony, dostawa paliwa, otwieranie pojazdu i wydobywanie. Zobacz, czym się zajmujemy, i zadzwoń.",
    },
    title: "Nasze usługi",
    intro:
      "Cokolwiek zatrzymało Twój pojazd, zadzwoń do nas. Oto w czym możemy pomóc.",
    indexLabel: "Usługi",
    allLink: "Wszystkie usługi w szczegółach",
    towingLinkLabel: "Więcej o holowaniu pojazdów",
    serviceLinkLabel: "Więcej o tej usłudze",
    detailsTitle: "Czego się spodziewać",
    details: {
      towing:
        "Ładujemy Twój samochód, busa lub motocykl i zawozimy do warsztatu, do domu lub pod inny wskazany adres. Podaj nam cel, gdy zadzwonisz.",
      jumpStart:
        "Jeśli silnik nie odpala z powodu rozładowanego akumulatora, przyjeżdżamy i próbujemy go uruchomić na miejscu. Jeśli to nie pomoże, możemy odholować pojazd.",
      tyreChange:
        "Zakładamy koło zapasowe przy drodze. Jeśli nie masz zapasu lub jest uszkodzony, zawieziemy pojazd do wulkanizatora.",
      fuel: "Skończyło się paliwo? Przywozimy tyle, by dojechać do najbliższej stacji. Powiedz nam, czy pojazd jeździ na benzynę, czy na olej napędowy.",
      lockout:
        "Klucze zostały w środku lub zginęły? Otwieramy pojazd ostrożnie. Możemy poprosić o potwierdzenie, że pojazd należy do Ciebie.",
      recovery:
        "Utknąłeś w błocie, śniegu, rowie lub poza drogą? Wyciągamy pojazd na twarde podłoże i w razie potrzeby odholowujemy.",
    },
    pricing: {
      title: "Jak ustalamy cenę",
      text: "Każda interwencja jest inna, więc cena zależy od sytuacji. Zadzwoń, a podamy cenę dla Twojego przypadku.",
      factors: [
        { title: "Odległość", text: "Od Twojej lokalizacji do celu." },
        { title: "Rodzaj pojazdu", text: "Samochód osobowy, bus, motocykl lub ciężarówka." },
        { title: "Pora", text: "Kiedy potrzebujesz pomocy: w dzień, w nocy lub w święto." },
        { title: "Sprzęt", text: "Czy potrzebna jest wyciągarka lub inny specjalny sprzęt." },
      ],
    },
  },
  helpPage: {
    meta: {
      title: "Pomoc – Surać Towing",
      description:
        "Co nam powiedzieć, gdy dzwonisz, odpowiedzi na częste pytania i jak się z nami skontaktować o każdej porze.",
    },
    title: "Pomoc",
    intro:
      "Najszybciej uzyskasz pomoc, dzwoniąc do nas. Te odpowiedzi dotyczą najczęstszych pytań.",
    checklist: {
      title: "Co nam powiedzieć, gdy dzwonisz",
      intro: "Przygotowanie tych informacji oszczędza czas.",
      items: [
        "Gdzie jesteś: adres, nazwa drogi, kilometr lub pobliski punkt orientacyjny.",
        "Twój pojazd: marka, model, kolor i numer rejestracyjny.",
        "Co się stało: nie odpala, wypadek, przebita opona, brak paliwa, zatrzaśnięte klucze lub utknięcie.",
        "Dokąd zawieźć pojazd: do warsztatu, do domu lub pod inny adres.",
        "Numer telefonu, pod którym możemy się z Tobą skontaktować.",
      ],
    },
    faq: {
      title: "Częste pytania",
      cost: {
        question: "Ile to będzie kosztować?",
        answer:
          "Cena zależy od odległości, pojazdu, pory i ewentualnego specjalnego sprzętu. Zadzwoń, a podamy cenę dla Twojego przypadku.",
      },
      arrival: {
        question: "Jak szybko do mnie dojedziecie?",
        answer:
          "To zależy od tego, gdzie jesteś, i od ruchu. Gdy zadzwonisz, powiemy, kiedy mniej więcej przyjedzie kierowca.",
      },
      forSomeoneElse: {
        question: "Czy mogę zadzwonić w imieniu kogoś innego?",
        answer:
          "Tak. Powiedz nam dokładnie, gdzie jest pojazd, i podaj numer telefonu osoby, która przy nim czeka.",
      },
      waitingQuestion: "Co robić w oczekiwaniu na pomoc?",
      areaQuestion: "Czy działacie w mojej okolicy?",
    },
  },
  aboutPage: {
    meta: {
      title: "O nas – Surać Towing",
      description:
        "Kim jesteśmy i jak pracujemy: Surać Towing, holowanie i pomoc drogowa.",
    },
    title: "O nas",
    intro: "Gdy Twój pojazd stanie, uruchomimy go albo zawieziemy tam, gdzie trzeba.",
    who: {
      title: "Kim jesteśmy",
      paragraphs: [
        "Surać Towing to firma zajmująca się holowaniem i pomocą drogową. Pomagamy przy awariach, wypadkach, przebitych oponach, pustych bakach, zatrzaśniętych kluczach i pojazdach, które utknęły poza drogą.",
        "Nasze podejście jest proste: odbieramy telefon, jasno mówimy, co zrobimy i ile to będzie kosztować, i przyjeżdżamy do Ciebie.",
      ],
    },
    principles: {
      title: "Na co możesz liczyć",
      intro: "Nasze zobowiązania przy każdym telefonie.",
      items: {
        available: {
        title: "Dostępni całą dobę",
        text: "Awarie nie trzymają się godzin pracy. Możesz dzwonić w dzień i w nocy, w weekendy i święta.",
      },
        price: {
        title: "Cena przed rozpoczęciem",
        text: "Zanim wyruszymy, powiemy Ci, ile będzie kosztować usługa.",
      },
        care: {
        title: "Dbałość o Twój pojazd",
        text: "Traktujemy Twój pojazd jak własny, od załadunku po przekazanie.",
      },
        communication: {
        title: "Jasna komunikacja",
        text: "Mówimy, co zrobimy i mniej więcej kiedy przyjedziemy, bez mglistych obietnic.",
      },
      },
    },
    servicesLink: "Zobacz wszystkie usługi",
  },
  contactPage: {
    meta: {
      title: "Kontakt – Surać Towing",
      description:
        "Zadzwoń do Surać Towing lub napisz przez formularz w sprawach, które nie są pilne.",
    },
    title: "Kontakt",
    intro: "Gdy potrzebujesz pomocy na drodze, zadzwoń. W pozostałych sprawach napisz do nas.",
    channels: {
      phone: "Telefon",
      email: "E-mail",
      whatsapp: "Napisz do nas na WhatsAppie",
    },
    base: {
      title: "Nasza baza",
      mapLink: "Otwórz w Mapach Google",
    },
    form: {
      title: "Napisz do nas",
      intro: "W sprawie wycen, zapytań biznesowych lub pytań o wykonaną usługę. Odpowiadamy e-mailem lub telefonicznie.",
      urgentNote: "Wiadomości nie służą do zgłaszania nagłych przypadków. Jeśli potrzebujesz pomocy na drodze teraz, zadzwoń.",
      name: "Imię i nazwisko",
      email: "E-mail",
      phone: "Telefon",
      optional: "opcjonalnie",
      message: "Wiadomość",
      privacy: "Twoich danych używamy wyłącznie, aby odpowiedzieć na wiadomość.",
      privacyLink: "Polityka prywatności",
      submit: "Wyślij wiadomość",
      submitting: "Wysyłanie…",
      successTitle: "Wiadomość wysłana",
      successText: "Dziękujemy. Odpowiemy najszybciej, jak to możliwe.",
      sendAnother: "Wyślij kolejną wiadomość",
      errors: {
        nameRequired: "Wpisz swoje imię.",
        emailInvalid: "Wpisz poprawny adres e-mail.",
        phoneInvalid: "Wpisz poprawny numer telefonu lub zostaw pole puste.",
        messageShort: "Napisz co najmniej 10 znaków.",
        messageLong: "Wiadomość może mieć maksymalnie 2000 znaków.",
        rateLimited: "Zbyt wiele wiadomości z Twojego połączenia. Spróbuj ponownie za kilka minut lub zadzwoń.",
        unavailable: "Formularz jest teraz niedostępny. Prosimy o telefon.",
        failed: "Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń.",
      },
    },
  },
  gallery: {
    meta: {
      title: "Galeria – Surać Towing",
      description: "Zdjęcia lawet, holowania i pomocy drogowej Surać Towing w okolicach Zadaru.",
    },
    title: "Nasze pojazdy w akcji",
    intro: "Zobacz nasze lawety, interwencje pomocy drogowej i wyciąganie pojazdów w Zadarze i Dalmacji.",
    categories: {
      all: "Wszystkie zdjęcia",
      towing: "Holowanie i transport",
      recovery: "Wyciąganie pojazdów",
      roadside: "Pomoc drogowa",
    },
    lightbox: {
      close: "Zamknij zdjęcie",
      previous: "Poprzednie zdjęcie",
      next: "Następne zdjęcie",
      counter: "{current} / {total}",
    },
    photos: {
      truckCoast: {
        alt: "Laweta Surać przewożąca uszkodzonego busa nadmorską drogą",
        title: "Transport busa wzdłuż wybrzeża",
        location: "Wybrzeże Zadaru",
      },
      fleetHighway: {
        alt: "Żółta laweta Surać przewożąca srebrnego sedana autostradą A1 o zachodzie słońca w pobliżu mostu Maslenica",
        title: "Transport pojazdu autostradą A1",
        location: "Autostrada A1 · Maslenica",
      },
      nightRecovery: {
        alt: "Nocna interwencja na nadmorskiej drodze: żółta laweta z kogutami wciąga samochód na platformę",
        title: "Nocna akcja na trasie nadmorskiej",
        location: "Droga nadmorska D8",
      },
      winchRecovery: {
        alt: "Żółta laweta wyciąga białego SUV-a wciągarką ze żwirowego pobocza dalmatyńskiej drogi",
        title: "Wyciąganie wciągarką z pobocza",
        location: "Okolice Zadaru",
      },
      roadsideBattery: {
        alt: "Technik pomocy drogowej uruchamia akumulator niebieskiego auta przenośnym boosterem na parkingu w Zadarze",
        title: "Awaryjne odpalanie akumulatora",
        location: "Zadar",
      },
      urbanTowing: {
        alt: "Żółta laweta zabezpieczająca szarego SUV-a pasami na kamiennym nabrzeżu przy porcie promowym w Zadarze",
        title: "Załadunek w porcie i centrum",
        location: "Port promowy Zadar",
      },
    },
  },
  shareLocation: {
    button: "Udostępnij moją lokalizację",
    locating: "Ustalamy Twoją lokalizację…",
    hint: "Wyślij nam swoją dokładną pozycję SMS-em lub przez WhatsApp.",
    found: "Twoja lokalizacja jest gotowa do wysłania",
    accuracy: "Dokładność około {meters} m.",
    viewMap: "Sprawdź na mapie",
    sms: "Wyślij SMS-em",
    whatsapp: "Wyślij przez WhatsApp",
    message: "Dzień dobry, potrzebuję pomocy drogowej. Moja lokalizacja: {link}",
    denied: "Dostęp do lokalizacji jest zablokowany. Zezwól na niego w ustawieniach przeglądarki albo zadzwoń do nas i opisz, gdzie jesteś.",
    unavailable: "Nie udało się ustalić Twojej lokalizacji. Zadzwoń do nas i podaj pobliski punkt orientacyjny, nazwę drogi lub słupek kilometrowy.",
  },
  bookingPage: {
    meta: {
      title: "Zarezerwuj planowany transport pojazdu – Surać Towing",
      description: "Zamów w Surać Towing planowany transport pojazdu: podaj pojazd, miejsce odbioru, cel i datę, a odezwiemy się z potwierdzeniem.",
    },
    title: "Zarezerwuj planowany transport",
    intro: "Musisz przewieźć pojazd, ale to nie jest nagła sytuacja? Napisz, co, skąd i kiedy, a odezwiemy się, aby potwierdzić szczegóły i cenę.",
    note: "Ten formularz służy tylko do planowanego transportu. Jeśli potrzebujesz pomocy na drodze teraz, zadzwoń do nas.",
    promo: {
      title: "Planowany transport?",
      text: "Chcesz przewieźć pojazd do warsztatu lub pod nowy adres? Zarezerwuj online, a odezwiemy się z potwierdzeniem.",
      link: "Zarezerwuj transport",
    },
    form: {
      name: "Imię",
      phone: "Telefon",
      email: "E-mail",
      vehicle: "Pojazd",
      vehicleHint: "np. Volkswagen Golf, bus lub motocykl",
      pickup: "Adres odbioru",
      destination: "Adres docelowy",
      date: "Preferowana data",
      notes: "Uwagi",
      notesHint: "Preferowana godzina, czy pojazd jest sprawny, wszystko, co powinniśmy wiedzieć",
      privacy: "Twoich danych używamy wyłącznie do zorganizowania tego transportu.",
      submit: "Wyślij zgłoszenie",
      successTitle: "Zgłoszenie wysłane",
      successText: "Dziękujemy. Odezwiemy się, aby potwierdzić szczegóły i cenę.",
      sendAnother: "Wyślij kolejne zgłoszenie",
      errors: {
        nameRequired: "Podaj swoje imię.",
        phoneRequired: "Podaj numer telefonu, pod którym możemy się z Tobą skontaktować.",
        emailInvalid: "Podaj prawidłowy adres e-mail lub zostaw to pole puste.",
        vehicleRequired: "Napisz, który pojazd trzeba przewieźć.",
        pickupRequired: "Podaj adres odbioru.",
        destinationRequired: "Podaj adres docelowy.",
        dateInvalid: "Wybierz dzisiejszą lub późniejszą datę.",
        notesLong: "Uwagi nie mogą przekraczać 1000 znaków.",
      },
    },
  },
  requestPage: {
    meta: {
      title: "Zamów holowanie online – Surać Towing",
      description: "Zamów holowanie lub pomoc drogową online: napisz, gdzie jest pojazd i co się stało, a oddzwonimy, aby potwierdzić cenę i przyjazd.",
    },
    title: "Zamów holowanie",
    intro: "Pięć krótkich kroków. Oddzwonimy, aby potwierdzić cenę i kiedy możemy przyjechać.",
    stepLabel: "Krok {current} z {total}",
    back: "Wstecz",
    continue: "Dalej",
    change: "Zmień",
    loading: "Ładowanie formularza…",
    steps: {
      pickup: "Gdzie jest pojazd?",
      details: "Co się stało?",
      destination: "Dokąd mamy go zawieźć?",
      contact: "Jak możemy się z tobą skontaktować?",
      review: "Sprawdź i wyślij",
    },
    pickup: {
      address: "Adres lub miejsce",
      addressHint: "Ulica i miejscowość albo droga i najbliższy punkt orientacyjny lub słupek kilometrowy.",
      note: "Punkt orientacyjny, wjazd lub piętro",
      useLocation: "Użyj mojej lokalizacji",
      locating: "Ustalamy twoją lokalizację…",
      locationDenied: "Dostęp do lokalizacji jest wyłączony. Wpisz adres albo zezwól na lokalizację dla tej strony w ustawieniach przeglądarki.",
      locationUnavailable: "Nie udało się ustalić twojej lokalizacji. Wpisz adres.",
      accuracyWarning: "Twoja lokalizacja jest dokładna tylko do około {meters} m. Przesuń mapę tak, aby znacznik był na twoim pojeździe.",
      lookingUp: "Szukamy adresu…",
    },
    search: {
      searching: "Szukamy…",
      results: "Znaleziono adresy: {count}. Wybierz strzałkami.",
      noResults: "Nie znaleziono adresu. Sprawdź pisownię albo opisz miejsce własnymi słowami.",
      failed: "Wyszukiwanie adresów teraz nie działa. Wpisz adres własnymi słowami.",
    },
    map: {
      pickLabel: "Mapa: przesuń ją tak, aby znacznik był na twoim pojeździe",
      viewLabel: "Mapa z miejscem odbioru i celem",
      pinHint: "Przesuń mapę, aby znacznik był na twoim pojeździe",
      unavailable: "Nie udało się załadować mapy. Wpisz adres.",
      pickup: "Odbiór",
      destination: "Cel",
    },
    start: {
      title: "Zamów holowanie online",
      submit: "Dalej",
      note: "Bez płatności online. Oddzwonimy, aby potwierdzić cenę.",
    },
    details: {
      situationLabel: "Co się stało",
      situations: {
        wontStart: "Nie odpala",
        accident: "Wypadek",
        flatTyre: "Przebita opona",
        outOfFuel: "Brak paliwa",
        lockedOut: "Kluczyki zamknięte w środku",
        stuck: "Utknął lub zjechał z drogi",
      },
      vehicleLabel: "Twój pojazd",
      vehicles: {
        car: "Samochód osobowy",
        van: "Bus lub SUV",
        motorbike: "Motocykl",
        truck: "Ciężarówka",
      },
      plate: "Numer rejestracyjny",
      accidentWarning: "Jeśli ktoś jest ranny, najpierw zadzwoń pod 112.",
    },
    destination: {
      kinds: {
        advise: {
          title: "Jeszcze nie wiem",
          text: "Zaproponujemy warsztat, gdy zadzwonimy.",
        },
        address: {
          title: "Pod adres",
          text: "Warsztat, twój dom lub inne miejsce.",
        },
      },
      address: "Adres docelowy",
    },
    contact: {
      name: "Imię",
      phone: "Telefon",
      phoneHint: "Pod ten numer zadzwonimy, aby potwierdzić zgłoszenie.",
      email: "E-mail",
      payment: "Płatność",
      payments: {
        cash: "Gotówką u kierowcy",
        card: "Kartą u kierowcy",
      },
      cashOnly: "Płacisz kierowcy gotówką na miejscu. Nie ma płatności online.",
      notes: "Coś jeszcze, o czym powinniśmy wiedzieć",
    },
    review: {
      priceNote: "Nie ma płatności online. Cenę i czas przyjazdu potwierdzimy, gdy oddzwonimy.",
      privacy: "Tych danych używamy wyłącznie do obsługi tego zgłoszenia.",
      submit: "Wyślij zgłoszenie",
    },
    success: {
      title: "Zgłoszenie przyjęte",
      text: "Numer twojego zgłoszenia to #{reference}. Oddzwonimy na numer {phone}.",
      urgent: "Jeśli to pilne lub jesteś w niebezpieczeństwie, zadzwoń do nas teraz.",
      newRequest: "Nowe zgłoszenie",
      track: "Śledź swoje zgłoszenie",
    },
    tracking: {
      title: "Twoje zgłoszenie #{reference}",
      autoUpdate: "Ta strona odświeża się sama.",
      callPrompt: "Masz pytanie albo coś się zmieniło? Zadzwoń do nas.",
      emailLink: "Śledź swoje zgłoszenie:",
      emailCall: "Pytania? Zadzwoń do nas:",
      labels: {
        pickup: "Odbiór",
        vehicle: "Pojazd",
        driver: "Kierowca",
        price: "Uzgodniona cena",
        requested: "Zgłoszono",
      },
      statuses: {
        new: { title: "Zgłoszenie przyjęte", text: "Mamy Twoje zgłoszenie. Oddzwonimy, aby potwierdzić cenę." },
        assigned: { title: "Kierowca przydzielony", text: "Do Twojego zgłoszenia przydzielono kierowcę." },
        en_route: { title: "Kierowca jest w drodze", text: "Twój kierowca jest w drodze do Ciebie." },
        arrived: { title: "Kierowca dojechał", text: "Twój kierowca dojechał na miejsce odbioru." },
        completed: { title: "Zlecenie zakończone", text: "Zlecenie jest zakończone. Dziękujemy, że wybrałeś nas." },
        cancelled: { title: "Zgłoszenie anulowane", text: "To zgłoszenie zostało anulowane. Jeśli nadal potrzebujesz pomocy, zadzwoń do nas." },
      },
    },
    errors: {
      pickupRequired: "Podaj, gdzie jest pojazd.",
      situationRequired: "Wybierz, co się stało.",
      vehicleRequired: "Wybierz typ pojazdu.",
      destinationRequired: "Podaj adres docelowy albo wybierz „Jeszcze nie wiem”.",
      textLong: "Tekst jest za długi. Skróć go.",
      nameRequired: "Podaj swoje imię.",
      phoneRequired: "Podaj numer telefonu, pod którym możemy do ciebie zadzwonić.",
      emailInvalid: "Podaj prawidłowy adres e-mail lub zostaw pole puste.",
      paymentRequired: "Wybierz sposób płatności.",
    },
  },
  privacyPage: {
    meta: {
      title: "Polityka prywatności – Surać Towing",
      description: "Jak Surać Towing przetwarza dane osobowe na tej stronie: formularz kontaktowy, hosting, statystyki i Twoje prawa.",
    },
    title: "Polityka prywatności",
    intro: "Jakie dane osobowe przetwarza ta strona, w jakim celu i jakie masz prawa.",
    sections: [
      {
        title: "Administrator danych",
        paragraphs: [
          "Administratorem danych osobowych przetwarzanych na tej stronie jest {name}, {city}, Chorwacja. Możesz skontaktować się z nami telefonicznie pod numerem {phone}.",
        ],
      },
      {
        title: "Zgłoszenie holowania online",
        paragraphs: [
          "Gdy wysyłasz zgłoszenie holowania, otrzymujemy i zapisujemy Twoje imię, numer telefonu, adres e-mail (jeśli go podasz), adres i położenie odbioru na mapie, pojazd i co się stało, cel, Twoje uwagi oraz język strony. Są zapisywane w bazie danych (Neon), a o zgłoszeniu informuje nas e-mail wysłany przez Resend. Używamy ich, aby do Ciebie oddzwonić, wysłać pomoc i prowadzić ewidencję zlecenia. Podstawą prawną jest Twoje zgłoszenie (art. 6 ust. 1 lit. b RODO) oraz nasz obowiązek prawny prowadzenia ewidencji księgowej (art. 6 ust. 1 lit. c RODO). Zgłoszenie przechowujemy tak długo, jak wymaga tego zlecenie oraz nasze obowiązki księgowe i prawne.",
          "Jeśli dotkniesz „Użyj mojej lokalizacji”, położenie jest ustalane na Twoim urządzeniu i zapisywane ze zgłoszeniem tylko wtedy, gdy je wyślesz. Gdy przesuwasz mapę lub wpisujesz adres, tekst lub położenie trafiają na nasz serwer, który prosi usługę adresową Photon (komoot) o znalezienie miejsc. Photon nie otrzymuje Twojego adresu IP.",
        ],
      },
      {
        title: "E-maile o Twoim zgłoszeniu",
        paragraphs: [
          "Jeśli podasz adres e-mail, wyślemy Ci potwierdzenie i wiadomość przy każdej zmianie statusu zgłoszenia, z linkiem do strony pokazującej status. Te e-maile są wysyłane przez Resend. Link zawiera długi losowy kod, a stronę może otworzyć każdy, kto ma link, więc nie udostępniaj go.",
        ],
      },
      {
        title: "Mapy",
        paragraphs: [
          "Mapy są wyświetlane przez MapLibre z kafelkami map z OpenFreeMap. Twoja przeglądarka pobiera kafelki bezpośrednio z OpenFreeMap, który dzięki temu otrzymuje Twój adres IP i oglądany obszar. Mapy ładują się tylko na stronach, które je pokazują.",
        ],
      },
      {
        title: "Konta pracowników i klientów biznesowych",
        paragraphs: [
          "Nasi pracownicy i klienci biznesowi logują się do prywatnych obszarów. Zapisujemy imię i nazwisko, adres e-mail, zahaszowane hasło (nigdy samo hasło), firmę oraz kto co zmienił w zleceniu. Logowanie ustawia jeden plik cookie, który utrzymuje Cię zalogowanym do 30 minut bezczynności; jest on potrzebny, aby logowanie działało. Aby ograniczyć zgadywanie haseł, przez kilka minut przechowywany jest zapis prób logowania, utworzony z jednokierunkowego kodu Twojego adresu IP i e-maila.",
        ],
      },
      {
        title: "Formularz kontaktowy",
        paragraphs: [
          "Gdy wysyłasz wiadomość, otrzymujemy Twoje imię, adres e-mail, numer telefonu (jeśli go podasz), treść wiadomości i język używanej strony. Formularz przesyła nam te dane e-mailem za pośrednictwem usługi wysyłki e-maili Resend. Nie są one zapisywane w bazie danych na tej stronie.",
          "Wykorzystujemy te dane wyłącznie po to, aby Ci odpowiedzieć. Podstawą prawną jest Twoje zapytanie (art. 6 ust. 1 lit. b RODO) oraz nasz prawnie uzasadniony interes w odpowiadaniu na zapytania (art. 6 ust. 1 lit. f RODO). Przechowujemy wiadomości tylko tak długo, jak jest to potrzebne do obsługi Twojego zapytania, chyba że prawo wymaga dłuższego przechowywania.",
        ],
      },
      {
        title: "Rozmowy telefoniczne",
        paragraphs: [
          "Gdy do nas dzwonisz, widzimy Twój numer telefonu i wykorzystujemy przekazane informacje, takie jak lokalizacja i pojazd, aby Ci pomóc.",
        ],
      },
      {
        title: "Formularz rezerwacji transportu",
        paragraphs: [
          "Gdy rezerwujesz planowany transport, otrzymujemy Twoje imię, numer telefonu, adres e-mail (jeśli go podasz), dane pojazdu, adres odbioru i adres docelowy, preferowaną datę oraz uwagi. Dane te są przesyłane i wykorzystywane tak samo jak wiadomości z formularza kontaktowego: wyłącznie do zorganizowania transportu i nie są zapisywane w bazie danych na tej stronie.",
        ],
      },
      {
        title: "Udostępnianie lokalizacji",
        paragraphs: [
          "Gdy dotkniesz „Udostępnij moją lokalizację”, przeglądarka poprosi Cię o zgodę i ustali Twoją pozycję na Twoim urządzeniu. Ta strona nie otrzymuje ani nie zapisuje Twojej lokalizacji: jest ona jedynie dodawana do SMS-a lub wiadomości WhatsApp, którą następnie sam decydujesz się do nas wysłać.",
        ],
      },
      {
        title: "WhatsApp",
        paragraphs: [
          "Gdy piszesz do nas przez WhatsApp, WhatsApp przetwarza wiadomość zgodnie z własną polityką prywatności. Widzimy Twój numer telefonu i treść wiadomości i wykorzystujemy je wyłącznie po to, aby Ci pomóc.",
        ],
      },
      {
        title: "Hosting i bezpieczeństwo",
        paragraphs: [
          "Ta strona jest hostowana przez Vercel. Jak każdy serwer WWW przetwarza Twój adres IP i dane techniczne każdego żądania, aby wyświetlać strony i dbać o bezpieczeństwo. Aby ograniczyć nadużycia formularza kontaktowego, Twój adres IP jest krótko przechowywany w pamięci serwera i nie jest zapisywany.",
        ],
      },
      {
        title: "Statystyki",
        paragraphs: [
          "Wizyty na tej stronie liczymy we własnej bazie danych, aby widzieć, które strony i przyciski są używane i jak szybko ładują się strony. Nie ustawiamy plików cookie, nie zapisujemy Twojego adresu IP ani imienia i niczego nie udostępniamy innym firmom: każda karta przeglądarki dostaje losowy numer, który znika po jej zamknięciu. Nic nie jest rejestrowane, jeśli przeglądarka wysyła Do Not Track. Dane te są usuwane po 180 dniach.",
        ],
      },
      {
        title: "Pliki cookie",
        paragraphs: [
          "Ta strona nie używa plików cookie dla odwiedzających. Tylko prywatne obszary dla pracowników i klientów biznesowych ustawiają jeden plik cookie, który utrzymuje Cię zalogowanym.",
        ],
      },
      {
        title: "Przekazywanie danych poza UE",
        paragraphs: [
          "Vercel i Resend mogą przetwarzać dane poza Unią Europejską. Takie przekazywanie opiera się na zabezpieczeniach wymaganych przez RODO, takich jak standardowe klauzule umowne Komisji Europejskiej.",
        ],
      },
      {
        title: "Czcionki i linki do innych stron",
        paragraphs: [
          "Czcionki są ładowane z tej strony, więc żadne dane nie są wysyłane do dostawców czcionek. Inne strony, do których prowadzą nasze linki, na przykład HAK, mają własne polityki prywatności.",
        ],
      },
      {
        title: "Twoje prawa",
        paragraphs: [
          "Masz prawo dostępu do swoich danych, ich sprostowania lub usunięcia, ograniczenia przetwarzania, wniesienia sprzeciwu oraz przenoszenia danych. Aby skorzystać z tych praw, zadzwoń do nas pod numer {phone}.",
          "Możesz również złożyć skargę do chorwackiej Agencji Ochrony Danych Osobowych (AZOP) na stronie azop.hr.",
        ],
      },
    ],
  },
  footer: {
    rights: "Wszelkie prawa zastrzeżone.",
    languages: "Język",
    pagesTitle: "Strony",
    privacy: "Polityka prywatności",
    reviews: "Nasze opinie w Google",
  },
};

export default pl;
