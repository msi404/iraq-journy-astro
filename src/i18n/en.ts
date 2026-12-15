import type { SiteContent } from "./types";

export const en = {
  common: {
    brand: "Iraq Journey",
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeLabel: "Iraq Journey — home",
    primaryNavLabel: "Primary",
    scrollLabel: "Scroll",
    switchLanguage: "اقرأ هذه الصفحة بالعربية",
    whatsapp: {
      chat: {
        label: "Chat with us",
        ariaLabel: "Chat with us on WhatsApp — opens in a new tab",
        message: "Hello! I would like to know more about visiting Iraq.",
      },
      book: {
        label: "Plan your trip",
        ariaLabel: "Plan your trip on WhatsApp — opens in a new tab",
        message: "Hello! I would like to book a trip to Iraq. Could you help me plan it?",
        prompt: {
          title: "Ready to book your journey?",
          lead: "Tell us your dates and interests, and the travel desk will come back with a full itinerary — guides, permits and everything in between, settled together on WhatsApp.",
        },
      },
    },
  },

  nav: [
    { label: "Trips", path: "/trips" },
    { label: "Destinations", path: "/destinations" },
    { label: "Your guide", path: "/guide" },
    { label: "Reviews", path: "/reviews" },
    { label: "Before you go", path: "/plan" },
    { label: "Contact", path: "/contact" },
  ],

  gallery: {
    overline: "From our own trips",
    title: "Travellers we have guided",
    lead: "Every photograph below was taken on one of our tours — the same routes, the same guides, the same welcome. Ask us for the itinerary behind any of them.",
    label: "Photographs from our tours",
    previous: "Previous photo",
    next: "Next photo",
    slideLabel: "Photo {n} of {total}",
    photos: {
      ishtarGateGroup: {
        alt: "A guide and a family of travellers in front of the reconstructed Ishtar Gate at Babylon, its cobalt-blue brick ranked with bulls and dragons.",
        caption: "The Ishtar Gate, Babylon",
      },
      ctesiphonArchSunset: {
        alt: "Two travellers at Ctesiphon with the brick vault of Taq Kasra rising behind them in the last of the light.",
        caption: "Taq Kasra, Ctesiphon",
      },
      malwiyaMinaretGroup: {
        alt: "Three travellers at the foot of the Malwiya in Samarra, its spiral ramp winding up into a clear sky.",
        caption: "The Malwiya, Samarra",
      },
      hatraColonnadeGroup: {
        alt: "Travellers in front of the columned temple facade at Hatra, sunlit limestone against an open desert sky.",
        caption: "The temples of Hatra",
      },
      museumAssyrianGallery: {
        alt: "A group walking the Assyrian gallery of the Iraq Museum in Baghdad, carved reliefs and a standing figure lining the hall.",
        caption: "Assyrian galleries, the Iraq Museum",
      },
      teaHousePortraitWall: {
        alt: "Two visitors raising istikan glasses of tea in a Baghdad tea house, the wall behind them covered to the ceiling in framed photographs.",
        caption: "Tea on Mutanabbi Street",
      },
      masgoufLunchTable: {
        alt: "A masgouf split and grilled over the fire, served on a bed of herbs with flatbread and lemon, the cook seated behind the table.",
        caption: "Masgouf, straight off the fire",
      },
      qishlaClockTower: {
        alt: "Two travellers below the Ottoman clock tower in the Qishla courtyard, Baghdad.",
        caption: "The Qishla clock tower, Baghdad",
      },
      liberationMonumentRelief: {
        alt: "A couple photographed under the long bronze frieze of the Liberation Monument on Tahrir Square, Baghdad.",
        caption: "Nasb al-Hurriyah, Tahrir Square",
      },
      baghdadBronzeMonument: {
        alt: "Two travellers beside a bronze figure set among date palms in a Baghdad park.",
        caption: "Bronze among the date palms",
      },
      bronzeMonumentSkyward: {
        alt: "A bronze monument photographed from below against a pale sky, two travellers smiling in the foreground.",
        caption: "Looking up in the city",
      },
      robedStatueSunset: {
        alt: "Two men in front of a robed statue on a plinth, the low sun burning directly behind it.",
        caption: "Against the evening sun",
      },
      tigrisNightLights: {
        alt: "Two travellers on a bridge after dark, the lights of the far bank strung along the water behind them.",
        caption: "The river after dark",
      },
      rooftopBreadBreakfast: {
        alt: "A traveller at a rooftop table with three flatbreads straight from the oven, the city roofline behind him.",
        caption: "Breakfast on the roof",
      },
      goldenDomePlaza: {
        alt: "Two travellers on a busy shrine plaza, a golden dome and minarets rising through the crowd behind them.",
        caption: "Under the golden dome",
      },
      goldenShrineCourtyard: {
        alt: "Three travellers at the edge of a shrine courtyard, the gold dome and tiled minaret catching the afternoon light.",
        caption: "A shrine courtyard in the afternoon",
      },
      shrineGatewayArcade: {
        alt: "Visitors walking out through a tiled gateway, the vault above them worked in blue and gold.",
        caption: "Out through the tiled gate",
      },
      shrineInteriorVisit: {
        alt: "A guide inside a shrine, the silver and gold lattice of the tomb behind him and pilgrims moving past.",
        caption: "Inside the shrine",
      },
      shrinePlazaEvening: {
        alt: "Three travellers on a wide shrine esplanade in the evening, banners and palms running away down its length.",
        caption: "The esplanade at dusk",
      },
      lalishTempleVisit: {
        alt: "Two travellers sitting on a stone wall at Lalish, the fluted conical spires of the Yazidi temple rising beyond them.",
        caption: "Lalish, in the Sheikhan hills",
      },
      erbilCitadelStatue: {
        alt: "Two travellers below a statue at Erbil's airport welcome monument, its citadel-style wall running behind them.",
        caption: "Touching down in Erbil",
      },
      mountainViewpointSunset: {
        alt: "Three travellers at a railing on a northern mountain viewpoint, ridgelines fading into a hazy sunset.",
        caption: "A viewpoint in the north",
      },
      heritageStreetAfterRain: {
        alt: "Three travellers on wet cobblestones in a heritage street, bunting strung overhead and a minaret beyond the trees.",
        caption: "A heritage street after rain",
      },
      carvedStoneGateway: {
        alt: "Three travellers below a stone gateway carved with a face in relief.",
        caption: "At the carved gateway",
      },
      excavationMoundSign: {
        alt: "Three travellers sheltering under an umbrella on an excavation mound, beside a sign telling visitors that history started here.",
        caption: "Where history started",
      },
      paintedCeilingHall: {
        alt: "Four visitors under a painted ceiling, its panels crowded with scenes and a chandelier hanging at the centre.",
        caption: "Under a painted ceiling",
      },
      waterfrontTurquoiseDome: {
        alt: "Three travellers on an esplanade with a turquoise dome standing across the water behind them.",
        caption: "Across the water",
      },
      heritageFacadeSteps: {
        alt: "A family on the steps of a grand stone building, a carved relief set above its doorway.",
        caption: "On the steps",
      },
      malwiyaMinaretSelfie: {
        alt: "A guide and two travellers at the base of the Malwiya, the spiral ramp climbing behind them.",
        caption: "Back at the Malwiya",
      },
    },
  },

  testimonials: {
    overline: "From Tripadvisor",
    title: "What our guests say",
    lead: "Recent five-bubble reviews from travellers we guided — shown exactly as they wrote them.",
    ratingLabel: "Ibrahim: {rating} on Tripadvisor",
    sourceNote: "Shown as written by their authors.",
    profileCta: "See all of Ibrahim's reviews on Tripadvisor",
    regionLabel: "Guest reviews from Tripadvisor",
    slideLabel: "Review {n} of {total}",
    previous: "Previous review",
    next: "Next review",
  },

  book: {
    meta: {
      title: "Book Your Trip",
      seoTitle: "Book Your Private Iraq Tour",
      description:
        "Plan and book a private tour of Iraq. Send your dates and interests on WhatsApp and get a draft itinerary with guide, permits and transport included.",
    },
    hero: {
      overline: "Book your trip",
      title: "Tell us what you have in mind.",
      lead: "Three minutes of questions, then a conversation. The travel desk comes back to you on WhatsApp with a plan.",
    },
    form: {
      title: "Your trip request",
      lead: "Answer what you can and leave the rest. Dates and places can stay open.",
      nameLabel: "Your name",
      destination: {
        label: "Where to?",
        options: [
          { value: "unsure", label: "Not sure yet — advise me" },
          { value: "baghdad", label: "Baghdad" },
          { value: "erbil", label: "Erbil & Kurdistan" },
          { value: "the-marshes", label: "The Mesopotamian Marshes" },
          { value: "basra", label: "Basra" },
          { value: "mosul", label: "Mosul" },
          { value: "najaf", label: "Najaf & the shrine cities" },
          { value: "samarra", label: "Samarra" },
          { value: "babylon", label: "Babylon" },
          { value: "ur", label: "Ur & the deep south" },
          { value: "hatra", label: "Hatra" },
          { value: "grand", label: "The grand tour — several of these" },
        ],
      },
      month: {
        label: "When, roughly?",
        options: [
          { value: "flexible", label: "Flexible" },
          { value: "01", label: "January" },
          { value: "02", label: "February" },
          { value: "03", label: "March" },
          { value: "04", label: "April" },
          { value: "05", label: "May" },
          { value: "06", label: "June" },
          { value: "07", label: "July" },
          { value: "08", label: "August" },
          { value: "09", label: "September" },
          { value: "10", label: "October" },
          { value: "11", label: "November" },
          { value: "12", label: "December" },
        ],
      },
      nights: {
        label: "How long?",
        options: [
          { value: "3-4", label: "3–4 nights" },
          { value: "5-7", label: "5–7 nights" },
          { value: "8-11", label: "8–11 nights" },
          { value: "12+", label: "12 nights or more" },
          { value: "open", label: "Still deciding" },
        ],
      },
      party: {
        label: "How many of you?",
        options: [
          { value: "1", label: "Just me" },
          { value: "2", label: "Two of us" },
          { value: "3-5", label: "3–5 people" },
          { value: "6+", label: "6 or more" },
        ],
      },
      interests: {
        label: "What are you into?",
        options: [
          { value: "history", label: "History & archaeology" },
          { value: "food", label: "Food" },
          { value: "marshes", label: "Nature & the marshes" },
          { value: "mountains", label: "Mountains & Kurdistan" },
          { value: "photography", label: "Photography" },
          { value: "religious", label: "Religious sites" },
        ],
      },
      interestsHint: "Pick any",
      notesLabel: "Anything else?",
      notesPlaceholder: "Must-sees, mobility needs, food, dates, anything that helps us plan.",
      submit: "Send my request on WhatsApp",
      note: "Opens WhatsApp with your message ready. Nothing is booked until you confirm.",
      messageIntro: "Hello! I would like to book a trip to Iraq. Here is my request:",
    },
    steps: {
      title: "How booking works",
      items: [
        {
          title: "Send your request",
          blurb: "The form opens WhatsApp with your answers written out. Review the message and send it.",
        },
        {
          title: "Get a draft itinerary",
          blurb: "The travel desk replies with a day-by-day plan — route, guides, transport and site permits.",
        },
        {
          title: "Shape it and confirm",
          blurb: "Adjust anything in the chat. When the plan fits, you confirm the dates directly with your guide.",
        },
      ],
    },
    aside: {
      title: "Rather just talk?",
      blurb: "Skip the form and message the travel desk directly: same people, same number, English or Arabic.",
      alt: "Two guests raising istikan glasses of tea in a Baghdad tea house, the wall behind them covered in framed photographs.",
    },
    preview: {
      label: "Your message",
      hint: "Updates as you type",
      desk: "Iraq Journey travel desk",
      send: "Send on WhatsApp",
    },
    faq: {
      overline: "Booking questions",
      title: "Before you send",
      items: [
        {
          question: "Is anything booked when I send this?",
          answer:
            "No. Sending opens a WhatsApp chat with your answers. Nothing is booked until you confirm the dates with your guide.",
        },
        {
          question: "Can you help with my visa?",
          answer:
            "Most passports get a visa on arrival at the airport, and one federal visa covers the whole country, Kurdistan included. Send us your nationality and we'll tell you which route applies.",
          path: "/plan/visa",
        },
      ],
    },
  },

  footer: {
    description:
      "A guiding company working across Iraq, from Baghdad to Kurdistan and the southern marshes.",
    columns: [
      {
        heading: "Explore",
        links: [
          { label: "Trips", path: "/trips" },
          { label: "Destinations", path: "/destinations" },
          { label: "Experiences", path: "/experiences" },
          { label: "Heritage sites", path: "/heritage" },
          { label: "About Iraq", path: "/about" },
        ],
      },
      {
        heading: "Iraq Journey",
        links: [
          { label: "About us", path: "/about-us" },
          { label: "Your guide", path: "/guide" },
          { label: "Reviews", path: "/reviews" },
        ],
      },
      {
        heading: "Plan",
        links: [
          { label: "Before you go", path: "/plan" },
          { label: "Visa", path: "/plan/visa" },
          { label: "Safety", path: "/plan/safety" },
          { label: "When to visit", path: "/plan/when-to-visit" },
          { label: "Getting around", path: "/plan/getting-around" },
        ],
      },
    ],
    contactHeading: "Contact",
    whatsappLabel: "WhatsApp {number}",
    tripadvisorLabel: "Iraq Journey on Tripadvisor",
    privacyLabel: "Privacy policy",
    owner: "Iraq Journey",
    rights: "All rights reserved.",
    imageCredit:
      'Banner photography: “Ziggurat of Ur Site in Nasiriyah” by Alli Khalil, “Panorama view of the Erbil Citadel” by Osama Shukir Muhammed Amin, and “Ruins of Hatra” by Hussein Al-Mukhtar — all resized, <a class="underline underline-offset-2 hover:text-white" href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license noopener noreferrer" target="_blank">CC BY-SA 4.0</a>; “Hawler Castle” by jan kurdistani, <a class="underline underline-offset-2 hover:text-white" href="https://creativecommons.org/licenses/by-sa/2.0/" rel="license noopener noreferrer" target="_blank">CC BY-SA 2.0</a>.',
  },

  home: {
    meta: {
      title: "Iraq Journey",
      seoTitle: "Iraq Journey – Private Tours & Local Guides in Iraq",
      description:
        "Iraq Journey offers private tours across Iraq with experienced local guides. Explore Baghdad, Babylon, Kurdistan and the Mesopotamian Marshes.",
    },
    hero: {
      tagline: "Discover the Cradle of Civilization",
      title: "Explore Iraq",
      titleMuted: "with Iraq Journey.",
      lead: "Iraq Journey is a local tour company running private guided tours across Iraq, from the historic streets of Baghdad and the ancient city of Babylon to the mountains of Kurdistan and the Mesopotamian Marshes. Every trip is planned with you on WhatsApp.",
      primaryCta: "Plan my trip on WhatsApp",
      secondaryCta: "See sample trips",
      alt: "Ibrahim with a group of travellers in front of the blue-glazed Ishtar Gate at Babylon.",
      caption: "The Ishtar Gate, Babylon",
      stats: [
        { value: "{rating}", label: "Our guide Ibrahim on Tripadvisor", source: "tripadvisor" },
        { value: "EN · عربي", label: "Guided in English and Arabic" },
        { value: "1:1", label: "Every trip planned with you" },
      ],
    },
    trips: {
      overline: "Sample trips",
      title: "Start from a route. Make it yours.",
      lead: "Every trip is private. These are starting points, not packages: change the days, the pace and the stops in the chat.",
      featured: ["mesopotamia-essentials", "erbil-mountains", "ur-marshes"],
      customTitle: "None of these quite right?",
      customLead: "Tell us what you like and we'll build a route from scratch.",
      allCta: "See all trips",
      customCta: "Build my own trip",
    },
    photos: {
      overline: "From our own trips",
      title: "Travellers we've guided",
      allCta: "See all 29 photos",
    },
    guide: {
      overline: "Your guide",
      title: "Meet Ibrahim",
      facts: [
        { label: "Languages", value: "English, Arabic" },
        { label: "Based in", value: "Baghdad" },
      ],
      primaryCta: "Message Ibrahim",
      secondaryCta: "More about Ibrahim",
      alt: "Ibrahim, your guide, smiling at a café table in Baghdad.",
    },
    destinations: {
      overline: "Destinations",
      title: "Where we go",
      lead: "Iraq has six UNESCO World Heritage sites, from Babylon to the southern marshes. Ask which fit your route.",
      items: [
        {
          slug: "baghdad",
          name: "Baghdad",
          region: "Central Iraq",
          blurb: "The City of Peace, where ancient history meets modern Arab culture.",
          image: "baghdadStreet",
          alt: "Booksellers and browsers on Al-Mutanabbi Street, Baghdad.",
        },
        {
          slug: "erbil",
          name: "Erbil",
          region: "Kurdistan",
          blurb: "One of the oldest continuously inhabited cities, crowned by its Citadel.",
          image: "erbilCitadel",
          alt: "The walls of the Erbil Citadel above the city.",
        },
        {
          slug: "the-marshes",
          name: "The Marshes",
          region: "South Iraq",
          blurb: "Waterways and reed islands, the ancestral home of the Marsh Arabs.",
          image: "ahwarMarshes",
          alt: "Water buffalo wading through the reed channels of the southern marshes.",
        },
        {
          slug: "babylon",
          name: "Babylon",
          region: "Central Iraq",
          blurb: "The heart of ancient empires, and its rebuilt Ishtar Gate.",
          image: "babylonWalls",
          alt: "The rebuilt brick walls of Babylon.",
        },
        {
          slug: "samarra",
          name: "Samarra",
          region: "Central Iraq",
          blurb: "The spiral minaret of the Great Mosque, the Malwiya.",
          image: "samarraMalwiya",
          alt: "The spiral Malwiya minaret of Samarra against a clear sky.",
        },
      ],
      cta: "Ask which places fit your dates",
      ctaNote: "We'll suggest a route on WhatsApp.",
    },
    how: {
      overline: "How it works",
      title: "Three minutes of questions, then a conversation.",
      primaryCta: "Start my trip request",
      secondaryCta: "Or just say hello on WhatsApp",
    },
    reviews: {
      ratingNote: "Our guide Ibrahim's rating on Tripadvisor, with five bubbles in every review",
      cta: "Read every review of Ibrahim on Tripadvisor",
    },
    before: {
      overline: "Before you go",
      title: "What everyone asks first",
      lead: "Something else on your mind?",
      leadLink: "Ask us on WhatsApp",
      cta: "Read the full travel guide",
      items: [
        {
          question: "Do I need a visa?",
          answer:
            "Most visitors get one on landing: citizens of the EU, the UK, the US, Canada, Australia and others are issued a visa on arrival at Baghdad, Erbil, Basra or Najaf, currently around $75 in cash dollars. One federal visa covers the whole country, Kurdistan included.",
          path: "/plan/visa",
        },
        {
          question: "Is it safe to travel?",
          answer:
            "The Kurdistan Region has been stable for years. Baghdad, Babylon, Najaf, Ur and the marshes are visited regularly, best with a local guide who handles permits and checkpoints. Read your own government's advisory before you commit.",
          path: "/plan/safety",
        },
        {
          question: "When should I come?",
          answer:
            "Spring (March to May) and autumn (October and November). Summer passes 45°C in the centre and south, so summer trips stay north; winter is the season for the marshes.",
          path: "/plan/when-to-visit",
        },
        {
          question: "How do we get around?",
          answer:
            "By private car and driver between stops, with a domestic flight when the distances are long. The overnight Baghdad–Basra sleeper is there if you want the journey to be part of the trip.",
          path: "/plan/getting-around",
        },
      ],
    },
    closing: {
      title: "Tell us your dates. We'll send back a plan.",
      primaryCta: "Plan my trip on WhatsApp",
      secondaryCta: "Or fill in the trip form",
      note: "Nothing is booked until you confirm",
    },
  },

  guide: {
    meta: {
      title: "Your Guide",
      seoTitle: "Ibrahim, Private Tour Guide in Baghdad, Iraq",
      description:
        "Meet Ibrahim, the Baghdad-based guide behind Iraq Journey's private tours, rated {rating} on Tripadvisor by the travellers he has guided.",
    },
    hero: {
      overline: "Your guide",
      title: "Meet Ibrahim.",
      lead: "Based in Baghdad, guiding across Iraq from the capital to Kurdistan and the south. The reviews mention him by name for a reason.",
    },
    glance: {
      overline: "At a glance",
      title: "The person who answers your WhatsApp.",
      facts: [
        { label: "Languages", value: "English, Arabic" },
        { label: "Based in", value: "Baghdad" },
        { label: "Regions", value: "Central Iraq, Kurdistan and the south" },
      ],
      cta: "Message Ibrahim",
    },
    reviews: {
      overline: "From Tripadvisor",
      title: "What travellers say about him",
      cta: "Read all reviews",
    },
    work: {
      overline: "From our own trips",
      title: "A few days at work",
      photos: ["ishtarGateGroup", "malwiyaMinaretGroup", "lalishTempleVisit", "ctesiphonArchSunset"],
      cta: "See all photos",
    },
    closing: {
      title: "Plan your trip with Ibrahim.",
      lead: "Message him directly on WhatsApp, in English or Arabic.",
      primaryCta: "Message Ibrahim",
      secondaryCta: "Use the trip form",
    },
  },

  reviews: {
    meta: {
      title: "Reviews",
      seoTitle: "Iraq Tour Guide Reviews: Ibrahim on Tripadvisor",
      description:
        "What travellers say about touring Iraq with Ibrahim, Iraq Journey's guide: reviews from his Tripadvisor listing, shown as written, and photos from our trips.",
    },
    hero: {
      overline: "Reviews",
      title: "Rated {rating} by the travellers Ibrahim has guided.",
      lead: "Every review here was left on our guide Ibrahim's Tripadvisor listing, and is shown exactly as its author wrote it.",
      writeCta: "Travelled with us? Leave a review on Tripadvisor",
    },
    featuredLabel: "Featured review",
    allLabel: "All reviews",
    note: "Every review is shown as its author wrote it.",
    photos: {
      overline: "From our own trips",
      title: "Travellers we've guided",
      lead: "Every photo was taken on one of our tours: the same routes, the same guides. Ask us for the itinerary behind any of them.",
      showAll: "See all {n} photos",
    },
    closing: {
      title: "Be our next review.",
      lead: "Tell us your dates. We'll send back a plan on WhatsApp.",
      primaryCta: "Plan on WhatsApp",
      secondaryCta: "Use the trip form",
    },
  },

  aboutUs: {
    meta: {
      title: "About Iraq Journey",
      seoTitle: "About Iraq Journey | Our Local Tour Guides",
      description:
        "Iraq Journey is an independent tour company based in Baghdad, running private guided tours across Iraq in English and Arabic, planned with you on WhatsApp.",
    },
    hero: {
      overline: "About us",
      title: "A local tour company, based in Baghdad.",
      lead: "Iraq Journey is an independent, privately run guiding company. We plan private tours across Iraq with each traveller on WhatsApp, then guide them in person, in English or Arabic.",
    },
    services: {
      overline: "What we do",
      title: "Private tours, planned with you.",
      lead: "Every trip is private. Our sample trips are starting points, not packages: the days, the pace and the stops are yours to change.",
      items: [
        {
          title: "Private guided tours",
          blurb: "Day trips and multi-day routes across Iraq, with a guide who lives here, never a group package.",
        },
        {
          title: "A day-by-day plan",
          blurb: "Send your dates and interests and we reply with a draft itinerary: route, guide, transport and site permits.",
        },
        {
          title: "English and Arabic",
          blurb: "Planning, guiding and every message, in whichever of the two languages suits you.",
        },
        {
          title: "Help before you land",
          blurb: "Plain answers on visas, safety, seasons and getting around, and a person to ask when your case is different.",
        },
      ],
    },
    regions: {
      overline: "Where we go",
      title: "From Baghdad to Kurdistan and the marshes.",
      lead: "Central Iraq and the ancient cities of Mesopotamia, the Kurdish north, Mosul and the Jazira, and the far south: Ur, Basra and the Mesopotamian Marshes.",
      cta: "See all destinations",
    },
    guide: {
      overline: "Who guides you",
      title: "Meet Ibrahim, your guide.",
      body: "Ibrahim is based in Baghdad and guides in English and Arabic. Every review quoted on this site was left for him by a traveller he guided.",
      cta: "More about Ibrahim",
    },
    booking: {
      overline: "How booking works",
      title: "No forms to pay through. A conversation.",
      cta: "Start a trip request",
    },
    facts: {
      overline: "In brief",
      title: "Iraq Journey at a glance",
      items: [
        { label: "Company", value: "Iraq Journey, an independent private tour company (not a government body)" },
        { label: "Based in", value: "Baghdad, Iraq" },
        { label: "Area served", value: "All of Iraq, including the Kurdistan Region" },
        { label: "Languages", value: "English, Arabic" },
        { label: "Phone & WhatsApp", value: "+964 770 897 5788" },
      ],
      tripadvisorGuide: "Reviews of our guide Ibrahim on Tripadvisor",
      photosNote: "The photographs of travellers on this site were taken on our own tours.",
      photosCta: "See the photos",
    },
    closing: {
      title: "Plan your trip with Iraq Journey.",
      lead: "Tell us your dates and interests. We'll reply on WhatsApp with a plan.",
      primaryCta: "Plan on WhatsApp",
      secondaryCta: "Use the trip form",
    },
  },

  trips: {
    meta: {
      title: "Trips",
      seoTitle: "Private Iraq Tour Itineraries: Babylon, Erbil, Ur",
      description:
        "Sample private itineraries across Iraq: Mesopotamia's sites, Baghdad in depth, Erbil and the mountains, Ur and the marshes. Shape any of them on WhatsApp.",
    },
    hero: {
      overline: "Trips",
      title: "Private trips, built around you.",
      lead: "Every trip is private and planned with you. Start from one of these routes, then change the days, the pace and the stops in the chat.",
    },
    list: {
      overline: "Sample trips",
      title: "Pick a starting point",
      filterLabel: "Filter trips by region",
      filters: [
        { value: "all", label: "All trips" },
        { value: "central", label: "Central Iraq" },
        { value: "kurdistan", label: "Kurdistan" },
        { value: "south", label: "South Iraq" },
        { value: "across", label: "Across Iraq" },
      ],
      priceLabel: "From {price} per person",
      askCta: "Ask about this trip",
      askMessage: "Hello! I'm interested in the {trip} trip. Could you tell me more?",
      customTitle: "None of these quite right?",
      customLead: "Tell us what you like and we'll build a route from scratch.",
      customCta: "Build my own trip",
    },
    items: [
      {
        id: "mesopotamia-essentials",
        region: "central",
        regionLabel: "Central Iraq",
        tag: "Good first trip",
        title: "Mesopotamia Essentials",
        route: "Baghdad → Ctesiphon → Babylon → Samarra",
        highlights: [
          "The Ishtar Gate and the ruins of Babylon",
          "The spiral Malwiya minaret at Samarra",
          "Taq Kasra, the great arch of Ctesiphon",
        ],
        image: "samarraMalwiyaArch",
        alt: "The Malwiya minaret seen through a brick arch at Samarra.",
      },
      {
        id: "baghdad-in-depth",
        region: "central",
        regionLabel: "Central Iraq",
        tag: "Short trip",
        title: "Baghdad in Depth",
        route: "Al-Mutanabbi Street · Al-Mustansiriya · the Tigris",
        highlights: [
          "The Friday book market on Al-Mutanabbi Street",
          "Al-Mustansiriya Madrasa",
          "Tea houses and the old souks",
        ],
        image: "baghdadStreet",
        alt: "Booksellers and browsers on Al-Mutanabbi Street, Baghdad.",
      },
      {
        id: "babylon-day-trip",
        region: "central",
        regionLabel: "Central Iraq",
        duration: "Day trip",
        title: "Babylon Day Trip",
        route: "Baghdad → Babylon → Baghdad",
        highlights: ["The Ishtar Gate and the Processional Way"],
        image: "ishtarGateGroup",
        alt: "A group of travellers at the Ishtar Gate, Babylon.",
      },
      {
        id: "erbil-mountains",
        region: "kurdistan",
        regionLabel: "Kurdistan",
        title: "Erbil & the Mountains",
        route: "Erbil · the Citadel · the mountains",
        highlights: ["The Erbil Citadel and the bazaar below it", "Cooler weather, even in summer"],
        image: "erbilCitadel",
        alt: "The walls of the Erbil Citadel above the city.",
      },
      {
        id: "ur-marshes",
        region: "south",
        regionLabel: "South Iraq",
        title: "Ur & the Marshes",
        route: "Nasiriyah · the Ziggurat of Ur · the Marshes",
        highlights: ["The Ziggurat of Ur", "A boat through the reed marshes"],
        image: "ahwarSunrise",
        alt: "Travellers in a boat on the channels of the southern marshes.",
      },
      {
        id: "north-to-south",
        region: "across",
        regionLabel: "Across Iraq",
        tag: "Longest",
        title: "North to South",
        route: "Erbil → Baghdad → Babylon → Ur → the Marshes",
        highlights: ["Kurdistan, Mesopotamia and the marshes in one trip"],
        image: "urZiggurat",
        alt: "A traveller climbing the great staircase of the Ziggurat of Ur.",
      },
    ],
    included: {
      overline: "In every trip",
      title: "What's included",
      lead: "From the draft itinerary: route, guides, transport and site permits.",
      items: [
        { title: "Your own guide", blurb: "English or Arabic, with you for the whole trip." },
        { title: "Driver and vehicle", blurb: "Private transport between every stop." },
        { title: "Site permits", blurb: "Arranged before you arrive, so you aren't stuck at a gate." },
        { title: "Planning on WhatsApp", blurb: "Change the plan in the chat, before and during the trip." },
      ],
    },
    closing: {
      title: "Not sure which trip fits?",
      lead: "Tell us your dates and what you're into. We'll suggest a route.",
      primaryCta: "Plan on WhatsApp",
      secondaryCta: "Use the trip form",
    },
  },

  destinations: {
    meta: {
      title: "Destinations",
      seoTitle: "Iraq Destinations: Baghdad, Babylon, Erbil & More",
      description:
        "Where to go in Iraq: Baghdad, Erbil, Basra, Mosul, Najaf, Samarra, Babylon, Ur, Hatra, Ashur and the Mesopotamian Marshes, with private guided trips to each.",
    },
    hero: {
      overline: "Destinations",
      title: "From the Tigris to the mountains.",
      lead: "Baghdad and the ancient cities of Mesopotamia, the Kurdish north and the marshes of the south. Every trip mixes and matches.",
      alt: "A panorama of the Citadel of Erbil crowning its ancient tell, the unbroken ring of mudbrick facades running the length of the mound against a clear sky.",
    },
    jumpLabel: "Regions",
    regions: [
      {
        key: "central",
        title: "Central Iraq",
        lead: "Mesopotamia's heartland: the capital, and the ancient cities along the Tigris and Euphrates.",
      },
      {
        key: "kurdistan",
        title: "Kurdistan",
        lead: "The north-east: an ancient citadel city, mountain roads and cooler summers.",
      },
      {
        key: "north",
        title: "North Iraq",
        lead: "Mosul's rebuilt old city, and the caravan and royal cities of the Jazira around it.",
      },
      {
        key: "south",
        title: "South Iraq",
        lead: "Where writing began: Sumerian cities, the marshes and the port of Basra.",
      },
    ],
    list: [
      {
        slug: "baghdad",
        image: "baghdadMonument",
        alt: "The Al-Shaheed Martyr's Monument in Baghdad, the Iraqi flag furled at the centre of its split turquoise dome.",
        name: "Baghdad",
        overline: "The Heart of Iraq",
        region: "Central Iraq",
        regionKey: "central",
        interestKeys: ["history", "culinary"],
        climateKey: "desert",
        excerpt:
          "Explore the historic intellectual capital of the Islamic world, where the Tigris whispers secrets of ancient caliphates.",
        meta: { label: "Today", value: "32° Clear sky" },
        cta: "Explore city guide",
        featured: true,
      },
      {
        slug: "erbil",
        image: "erbilPortrait",
        alt: "The Citadel of Erbil from the air — the walled oval of the old city on its tell, with the streets of modern Erbil radiating out around it.",
        name: "Erbil",
        overline: "The Ancient Citadel",
        region: "Kurdistan",
        regionKey: "kurdistan",
        interestKeys: ["history", "nature"],
        climateKey: "highland",
        excerpt:
          "Six thousand years of unbroken settlement, layered tell upon tell beneath a fortress skyline.",
        meta: { label: "Today", value: "24° Cloud" },
        cta: "Explore the Citadel",
      },
      {
        slug: "basra",
        image: "basraMarshes",
        alt: "Visitors seated in a long wooden boat running down a southern waterway at golden hour, reed banks on either side and the boatman steering from the stern.",
        name: "Basra",
        // The marshes page carries "Venice of the East"; two cards claiming the
        // same epithet read as an editing mistake. Basra keeps its own.
        overline: "Gate to the Gulf",
        region: "South Iraq",
        regionKey: "south",
        interestKeys: ["nature", "culinary"],
        climateKey: "wetland",
        excerpt:
          "Canals, date palms and the gate to the Persian Gulf, where Iraq meets the open sea.",
        meta: { label: "Known for", value: "Gate to the Gulf" },
        cta: "Explore the canals",
      },
      {
        slug: "the-marshes",
        image: "ahwarMarshes",
        alt: "Water buffalo standing chest-deep in a marsh channel among the reeds, a herder's boat moored beyond them.",
        name: "The Marshes",
        overline: "The Garden of Eden",
        region: "South Iraq",
        regionKey: "south",
        interestKeys: ["nature"],
        climateKey: "wetland",
        excerpt:
          "A labyrinth of waterways and reed islands teeming with life, and the ancestral home of the Marsh Arabs.",
        meta: { label: "Status", value: "UNESCO Heritage" },
        cta: "Experience the wild",
      },
      {
        slug: "mosul",
        image: "mosulReconstruction",
        alt: "A vaulted alley in Mosul's old city, damaged stone walls on either side and a painted mural of a girl above the arch.",
        name: "Mosul",
        overline: "Spirit of Resilience",
        region: "North Iraq",
        regionKey: "north",
        interestKeys: ["history"],
        climateKey: "desert",
        excerpt:
          "A city rebuilding its old town stone by stone, with craftsmanship returning to the Tigris' western bank.",
        meta: { label: "Today", value: "28° Partly cloudy" },
        cta: "Explore the old city",
      },
      {
        slug: "najaf",
        image: "najafCemetery",
        alt: "Wadi al-Salam in Najaf seen from above, the world's largest cemetery spreading in pale domes and vaults to the horizon.",
        name: "Najaf",
        overline: "Holy City of Peace",
        region: "Central Iraq",
        regionKey: "central",
        interestKeys: ["religious", "history"],
        climateKey: "desert",
        excerpt:
          "One of the world's great centres of pilgrimage and learning, crowned by a dome of beaten gold.",
        meta: { label: "Known for", value: "Spiritual sanctuary" },
        cta: "Explore the shrine",
      },
      {
        slug: "samarra",
        image: "samarraSpiral",
        alt: "The spiral Malwiya minaret of Samarra rising above the paved court of the Great Mosque, a visitor watching from the shade of the wall.",
        name: "Samarra",
        overline: "The Abbasid Capital",
        region: "Central Iraq",
        regionKey: "central",
        interestKeys: ["history", "religious"],
        climateKey: "desert",
        excerpt:
          "The spiral minaret and the largest mosque of its age, left standing where the caliphate walked away from them.",
        meta: { label: "Inscribed", value: "UNESCO 2007" },
        cta: "Explore Samarra",
      },
      {
        slug: "babylon",
        image: "babylonGate",
        alt: "A visitor standing in the arch of the reconstructed Ishtar Gate at Babylon, rows of white bulls and sirrush dragons ranked across the blue-glazed brick.",
        name: "Babylon",
        overline: "The Gate of the Gods",
        region: "Central Iraq",
        regionKey: "central",
        interestKeys: ["history"],
        climateKey: "desert",
        excerpt:
          "Hammurabi's capital and Nebuchadnezzar's processional way, ninety minutes south of Baghdad.",
        meta: { label: "Inscribed", value: "UNESCO 2019" },
        cta: "Explore Babylon",
      },
      {
        slug: "ur",
        image: "urZiggurat",
        alt: "A visitor climbing the great central staircase of the Ziggurat of Ur, buttressed brick terraces rising on either side.",
        name: "Ur",
        overline: "The First City",
        region: "South Iraq",
        regionKey: "south",
        interestKeys: ["history"],
        climateKey: "desert",
        excerpt:
          "A Sumerian port whose ziggurat has stood four thousand years, and where writing first learned to count.",
        meta: { label: "Inscribed", value: "UNESCO 2016" },
        cta: "Explore Ur",
      },
      {
        slug: "hatra",
        image: "hatraIwans",
        alt: "Visitors on the steps of the great columned temple facade at Hatra, honey-coloured limestone standing to full height against a clear desert sky.",
        name: "Hatra",
        overline: "The Fortress of the Sun",
        region: "North Iraq",
        regionKey: "north",
        interestKeys: ["history"],
        climateKey: "desert",
        excerpt:
          "A Parthian caravan city that held off two Roman emperors, and whose temples still stand at full height.",
        meta: { label: "Inscribed", value: "UNESCO 1985" },
        cta: "Explore Hatra",
      },
      {
        slug: "ashur",
        name: "Ashur",
        overline: "The First Assyrian Capital",
        region: "North Iraq",
        regionKey: "north",
        interestKeys: ["history"],
        climateKey: "desert",
        excerpt:
          "The city Assyria took its name from, on a bluff above the Tigris — and on the danger list since the year it was inscribed.",
        meta: { label: "Inscribed", value: "UNESCO 2003" },
        cta: "Explore Ashur",
      },
    ],
    unesco: {
      overline: "UNESCO World Heritage",
      title: "Six World Heritage sites",
      lead: "Ask which ones fit your route.",
      chip: "UNESCO sites",
    },
    closing: {
      title: "Can't decide where to go?",
      lead: "Tell us your dates and interests. We'll suggest a route on WhatsApp.",
      primaryCta: "Plan on WhatsApp",
      secondaryCta: "Use the trip form",
    },
  },

  destinationDetails: {
    backToAll: "All destinations",
    heroPrimaryCta: { label: "Plan your visit", path: "/book" },
    heroSecondaryCta: { label: "See the heritage", path: "/heritage" },
    closing: {
      overline: "Keep going",
      title: "One country, seven thousand years",
      lead: "No single city tells the whole story. Follow the thread onward — through the gallery of destinations, or straight into planning the trip.",
      primaryCta: { label: "Plan your journey", path: "/book" },
      secondaryCta: { label: "Browse all destinations", path: "/destinations" },
    },
    related: {
      title: "Keep exploring",
      destinationsLabel: "Nearby on the same trip",
      planLabel: "Plan your visit",
      plan: [
        { label: "Sample trips and itineraries", path: "/trips" },
        { label: "Iraq's UNESCO World Heritage sites", path: "/heritage" },
        { label: "Before you go: visas, safety, seasons", path: "/plan" },
        { label: "Book a private tour", path: "/book" },
      ],
    },
    entries: [
      {
        slug: "baghdad",
        meta: {
          title: "Baghdad",
          seoTitle: "Baghdad Private Tours & Local Guides",
          description:
            "Visit Baghdad with a local guide: Al-Mutanabbi Street's book market, the Iraq Museum, masgouf on the Tigris and the city of the House of Wisdom.",
        },
        hero: {
          chip: "Central Iraq",
          overline: "The City of Peace",
          title: "Baghdad",
          lead: "The beating heart of Mesopotamia, where the echoes of the Islamic Golden Age still carry through the souks and along the banks of the Tigris.",
          image: "baghdadSkyline",
          alt: "Seagulls lifting off the Tigris beside a riverfront railing in Baghdad, the far bank of the city running along the horizon.",
        },
        narrative: {
          overline: "A living legacy",
          title: "A Legacy Woven in Time",
          body: [
            "Founded in the 8th century as a perfect circle on the west bank of the Tigris, Baghdad became the intellectual capital of the world within a lifetime. The House of Wisdom drew scholars from three continents to translate, argue and extend what was then the sum of human knowledge — and algebra, optics and modern astronomy all carry its fingerprints.",
            "That inheritance is not kept behind glass. It is in the brickwork of the Al-Mustansiriya Madrasa, in the booksellers who still fill Al-Mutanabbi Street every Friday, and in the tea houses where the argument simply never stopped.",
          ],
          link: { label: "Follow the heritage trail", path: "/heritage" },
          image: "historicCourtyard",
          alt: "The courtyard of the Al-Mustansiriya Madrasa in Baghdad framed by a brick archway, its carved iwan and tiers of arched cells facing across the open paving.",
          aspect: "3/4",
        },
        highlights: {
          title: "Where to begin in Baghdad",
          lead: "Three ways into the city, each a half-day and none of them a museum piece.",
          cards: [
            {
              category: "Culture",
              title: "Al-Mutanabbi Street",
              blurb:
                "The book market that gives Baghdad its motto — the reader reads, the writer writes. Busiest on a Friday morning, and worth the crowd.",
              image: "baghdadStreet",
              alt: "Mutanabbi Street in Baghdad in the afternoon, colonnaded brick arcades lining the book market as people walk the paved street.",
            },
            {
              category: "Museums",
              title: "The Iraq Museum",
              blurb:
                "Sumer, Akkad, Assyria and Babylon under one roof, including the winged lamassu that once guarded palace gates at Khorsabad.",
              image: "iraqMuseum",
              alt: "The Assyrian gallery of the Iraq Museum in Baghdad, winged lamassu bulls and carved stone reliefs flanking the hall as visitors look down it.",
            },
            {
              category: "Cuisine",
              title: "Masgouf on the river",
              blurb:
                "Carp split, salted and stood on stakes around an open fire for the better part of an hour. Eaten late, beside the water, with bread and lemon.",
              image: "masgoufCuisine",
              focus: "bottom",
              alt: "A whole masgouf fish split and grilled over wood, served on a bed of fresh herbs with flatbread and lemon.",
            },
          ],
        },
      },
      {
        slug: "erbil",
        meta: {
          title: "Erbil",
          seoTitle: "Erbil Citadel & Kurdistan Travel Guide",
          description:
            "Visit Erbil (Hawler) in Iraqi Kurdistan: the UNESCO-listed citadel with 8,000 years of settlement, tea below its walls, mountain trails and hilltop shrines.",
        },
        hero: {
          chip: "Kurdistan Region",
          overline: "The Ancient Citadel",
          title: "Erbil",
          lead: "Where millennia of unbroken history meet the pulse of contemporary Kurdistan. Stand on the oldest continuously inhabited mound on Earth.",
          image: "erbilCitadel",
          alt: "The Citadel of Erbil rising on its tell above the modern city, golden brickwork lit by low sun under a clear Kurdistan sky.",
        },
        narrative: {
          overline: "A living monument",
          title: "8,000 Years of Continuous Life",
          body: [
            "Rising thirty metres above the plain, the Citadel is not a ruin but a stack. Sumerian, Assyrian, Sassanid and Ottoman settlements sit physically on top of one another, each one built from the collapse of the last, until the mound itself became the archaeology.",
            "Walk its lanes and the scale of that becomes ordinary: a gatehouse, a hammam, a textile museum, a view over Hawler's ring roads — and eight thousand years of people who never once left.",
          ],
          link: { label: "Follow the timeline", path: "/heritage" },
          image: "destinationsHero",
          alt: "The brick walls and gatehouse of the Citadel of Erbil seen from below, banded ornament running the length of the facade above the bare slope of the tell.",
          aspect: "4/3",
          badge: { icon: "history", value: "2014", label: "Inscribed on the UNESCO World Heritage List" },
        },
        highlights: {
          title: "Highlights of Hawler",
          lead: "The citadel is the reason to come. The region around it is the reason to stay a week.",
          cards: [
            {
              category: "Culture",
              title: "Tea below the walls",
              blurb:
                "The bazaar quarter at the foot of the mound runs on small glasses of dark tea, poured from copper and drunk standing up.",
              image: "iraqiTeaHouse",
              alt: "Two guests raising small glasses of dark tea in a traditional tea house, framed photographs covering the wall behind them to the ceiling.",
            },
            {
              category: "Nature",
              title: "The high country",
              blurb:
                "An hour north the plain breaks into limestone ridges and green valleys — walking country from March to May, and snow by December.",
              image: "kurdistanMountains",
              alt: "Travellers at a railing on a high viewpoint in the Kurdistan mountains, ridgelines fading one behind another into the evening haze.",
            },
            {
              category: "Heritage",
              title: "Hilltop shrines",
              blurb:
                "Small domed shrines crown the ridges around the city, marking pilgrim routes that predate every border drawn across this land.",
              image: "kurdistanShrine",
              alt: "A domed hilltop shrine in northern Iraq at golden hour, bare mountain ranges rising behind its stone enclosure.",
            },
          ],
        },
      },
      {
        slug: "the-marshes",
        meta: {
          title: "The Mesopotamian Marshes",
          seoTitle: "Mesopotamian Marshes Tours",
          description:
            "Tour the Mesopotamian Marshes of southern Iraq: mashoof canoe trips, water buffalo, reed mudhif guest halls and the Ma'dan way of life in a UNESCO site.",
        },
        hero: {
          chip: "South Iraq",
          overline: "The Ahwar",
          title: "The Venice of the East",
          lead: "Journey into the heart of the cradle of civilization — a wetland the size of a small country, where an ancient way of life still moves at the speed of a poled canoe.",
          image: "ahwarSunrise",
          alt: "Travellers seated low in a long wooden boat running down a marsh channel at golden hour, reed banks slipping past on either side.",
        },
        narrative: {
          overline: "Heritage & ecology",
          title: "Life Amongst the Reeds",
          body: [
            "For five thousand years the Ma'dan have built a life here out of the one material the marsh provides. The mudhif — a guest hall of bundled qasab reed, arched and vaulted without a single nail or beam — is raised in a day by a village working together, and the design has not needed to change since Sumer.",
            "The Ahwar is also one of the great biological crossroads. Drained almost to nothing in the 1990s and reflooded after 2003, it is again the wintering ground and stopover for millions of birds moving between Siberia and East Africa.",
          ],
          link: { label: "Discover the Ma'dan", path: "/heritage" },
          image: "mudhifVillage",
          alt: "Inside a mudhif guest hall, arched bundles of qasab reed vaulting overhead and a meal laid out on the woven mat below.",
          aspect: "16/9",
          badge: { icon: "eco", value: "2016", label: "Inscribed on the UNESCO World Heritage List" },
        },
        highlights: {
          title: "Ways into the Ahwar",
          lead: "There are no roads in the marsh. Everything below happens from a boat, or from the reed island it ties up at.",
          cards: [
            {
              category: "Journeys",
              title: "By mashoof",
              blurb:
                "The long, narrow canoe of the marshes, poled rather than rowed. Go out at first light, when the channels are still and the birds are up.",
              image: "basraMarshes",
              alt: "Visitors seated in a long wooden boat running down a southern waterway at golden hour, reed banks on either side and the boatman steering from the stern.",
            },
            {
              category: "Livelihoods",
              title: "Water buffalo herds",
              blurb:
                "Half-submerged herds are the economy of the marsh — milk, gaymar cream and dung fuel, moved from island to island by water.",
              image: "ahwarMarshes",
              alt: "Water buffalo standing chest-deep in a marsh channel among the reeds, a herder's boat moored beyond them.",
            },
            {
              category: "Culture",
              title: "Inside the mudhif",
              blurb:
                "Guest halls are open to travellers by long custom. Take off your shoes, sit on the mat, and expect to be fed before you are questioned.",
              image: "mesopotamianMarshes",
              alt: "A meal laid out on a woven mat inside a traditional reed mudhif in the Mesopotamian Marshes, arched bundles of qasab reed rising overhead.",
            },
          ],
        },
      },
      {
        slug: "basra",
        meta: {
          title: "Basra",
          seoTitle: "Basra Travel Guide: Shatt al-Arab & Date Groves",
          description:
            "Visit Basra, Iraq's gate to the Gulf: the Shatt al-Arab, date groves and canals, what to eat, when to come and how to get there, with a local guide.",
        },
        hero: {
          chip: "South Iraq",
          overline: "Gate to the Gulf",
          title: "Basra",
          lead: "Where the Tigris and the Euphrates finally become one river and run for the sea — through date groves, creeks, and a port that has faced east for a thousand years.",
          image: "basraWaterway",
          alt: "A long wooden boat running down a southern waterway at golden hour, reed banks on either side and the channel opening ahead.",
        },
        narrative: {
          overline: "Water and dates",
          title: "The River That Ends at the Sea",
          body: [
            "Above Qurna the two rivers of Mesopotamia meet and become the Shatt al-Arab, and Basra spreads along the creeks that branch off it. Medieval geographers described a city crossed by boat rather than by bridge, ringed by the largest date forest in the world — which is why Sinbad sails from here in the telling, and why the port has traded east for a thousand years.",
            "The groves thinned in the war years and some of the creeks silted up, but the geography has not moved. This is still the only coast Iraq has, still where the fish comes from, and still the doorstep of the Ahwar an hour to the north.",
          ],
          link: { label: "Continue to the Ahwar", path: "/destinations/the-marshes" },
          // No image: every photograph we hold of the far south is a snapshot of
          // visitors rather than of the water they are on.
        },
        facts: {
          title: "Basra, practically",
          lead: "Heat, water and distance shape a trip to the far south more than anything else. Start with these.",
          items: [
            {
              icon: "calendar",
              title: "When to come",
              blurb:
                "November to March. Summer here is the hottest in the country and humid with it — the high forties are ordinary in July.",
            },
            {
              icon: "restaurant",
              title: "What to eat",
              blurb:
                "River and Gulf fish, grilled or stewed, and dates in everything — including the syrup poured over gaymar at breakfast.",
            },
            {
              icon: "transport",
              title: "Getting there",
              blurb:
                "Basra International takes regional flights, and both the highway and the overnight train run the length of the country to Baghdad.",
            },
            {
              icon: "map",
              title: "Around the city",
              blurb:
                "Qurna, where the two rivers meet, is an hour north. Just past it the Hammar marshes begin, and with them the road into the Ahwar.",
            },
          ],
        },
      },
      {
        slug: "mosul",
        meta: {
          title: "Mosul",
          seoTitle: "Mosul Travel Guide: Old City, Hatra & Nineveh",
          description:
            "Visit Mosul as its old city is rebuilt stone by stone on the Tigris, with day trips to Hatra and the Assyrian capitals. Plan a guided trip to northern Iraq.",
        },
        hero: {
          chip: "North Iraq",
          overline: "Spirit of Resilience",
          title: "Mosul",
          lead: "A city putting its old town back together stone by stone, on a river bank that has been the crossing point of the north since Nineveh.",
          image: "mosulAlNuri",
          alt: "The rebuilt al-Hadba minaret of the Al-Nuri mosque rising over an old-city street in Mosul, visitors on the wet cobbles below.",
        },
        narrative: {
          overline: "Rebuilding",
          title: "Stone by Stone, House by House",
          body: [
            "Mosul's old city took the worst of the fighting in 2017. What is happening now on the western bank is slower and far quieter than the destruction was: masons re-cutting Mosul marble to the original profiles, families moving back into houses rebuilt around their own courtyards, and Al-Nuri and its minaret going up again from measured drawings.",
            "This is not a museum restoration. The alleys are lived in while the work goes on, and the murals on the standing walls were painted by the people who live behind them. Come with a local guide, ask before photographing, and buy your lunch in the market you walk through.",
          ],
          link: { label: "See the heritage", path: "/heritage" },
          image: "mosulReconstruction",
          alt: "A vaulted alley in Mosul's old city, damaged stone walls on either side and a painted mural of a girl holding a teddy bear above the arch.",
          aspect: "3/4",
        },
        highlights: {
          title: "Beyond the old city",
          lead: "Mosul sits in the middle of the Assyrian heartland. Three of its neighbours are worth the drive.",
          cards: [
            {
              category: "Heritage",
              title: "Hatra",
              blurb:
                "Two hours south, a Parthian caravan city whose temples still stand at full height — columns, carved cornices, pediments and all.",
              image: "hatraRuins",
              alt: "The Temple of Maren at Hatra seen from the corner, its colonnade, carved cornice and pedimented central arch standing to full height under a pale desert sky.",
            },
            {
              category: "Archaeology",
              title: "The Assyrian capitals",
              blurb:
                "Nineveh is the mound directly across the river, Khorsabad fifteen kilometres north-east. Their gate guardians and Ashurbanipal's tablet library now live in Baghdad.",
              image: "iraqMuseum",
              alt: "The Assyrian gallery of the Iraq Museum in Baghdad, winged lamassu bulls and carved stone reliefs flanking the hall as visitors look down it.",
            },
            {
              category: "Nearby",
              title: "East to Erbil",
              blurb:
                "Ninety minutes east the plain runs into the Kurdistan Region, and into a citadel that has been lived on for eight thousand years.",
              image: "erbilPortrait",
              alt: "The Citadel of Erbil from the air — the walled oval of the old city on its tell, with the streets of modern Erbil radiating out around it.",
            },
          ],
        },
      },
      {
        slug: "najaf",
        meta: {
          title: "Najaf",
          seoTitle: "Najaf: Imam Ali Shrine & Wadi al-Salam Guide",
          description:
            "Visiting Najaf: the Imam Ali Shrine, the thousand-year-old hawza and Wadi al-Salam, the world's largest cemetery. Dress code, photography and timing tips.",
        },
        hero: {
          chip: "Central Iraq",
          overline: "Holy City of Peace",
          title: "Najaf",
          lead: "One of the great centres of pilgrimage and learning in the Muslim world, gathered around a dome of beaten gold.",
          image: "najafShrine",
          alt: "A visitor looking out over Wadi al-Salam in Najaf, the domes and grave markers of the world's largest cemetery running unbroken to the horizon.",
        },
        narrative: {
          overline: "Pilgrimage and learning",
          title: "A Thousand Years of the Hawza",
          body: [
            "Najaf grew around a single grave. Pilgrims have come to the shrine of Imam Ali since the ninth century, and the hawza that formed beside it has taught law, logic and theology without a break ever since — in study circles on the floor rather than lecture halls.",
            "Everything around the shrine is built for arrival: caravanserais turned into guesthouses, streets of booksellers, and Wadi al-Salam spreading west, where the dead have been buried for fourteen centuries in what is now the largest cemetery on Earth.",
          ],
          link: { label: "See the heritage", path: "/heritage" },
          // No image: the one photograph we hold of Wadi al-Salam is centred on
          // an identifiable woman rather than on the cemetery.
          badge: {
            icon: "history",
            value: "1,400 years",
            label: "Wadi al-Salam has been in continuous burial use",
          },
        },
        facts: {
          title: "Visiting the shrine",
          lead: "The courtyards are open to visitors of any faith. A few things are worth knowing before you arrive.",
          items: [
            {
              icon: "verified",
              title: "Dress",
              blurb:
                "Modest dress for everyone. Women are lent an abaya at the gate if they need one, and shoes are left at the free deposits by every entrance.",
            },
            {
              icon: "safety",
              title: "Photography",
              blurb:
                "Phones are generally fine in the courtyard and not inside the tomb chamber. The rule shifts with the season — ask at the gate and follow the attendants.",
            },
            {
              icon: "calendar",
              title: "Timing",
              blurb:
                "Arbaeen, forty days after Ashura, brings millions of walkers through the city. Extraordinary to witness, and close to impossible to book a bed for.",
            },
            {
              icon: "map",
              title: "Nearby",
              blurb:
                "Kufa is ten kilometres north. Its great mosque is older than Najaf itself, and far quieter on an ordinary afternoon.",
            },
          ],
        },
      },
      {
        slug: "samarra",
        meta: {
          title: "Samarra",
          seoTitle: "Samarra: Malwiya Minaret & Great Mosque Guide",
          description:
            "Visit Samarra, the UNESCO-listed Abbasid capital: the spiral Malwiya minaret, the Great Mosque and the Askari shrine, plus access and how to get there.",
        },
        hero: {
          chip: "Central Iraq",
          overline: "The Abbasid Capital",
          title: "Samarra",
          lead: "For fifty-six years the caliphate ruled the Islamic world from here — and then left, taking the court with it and leaving the city where it stood.",
          image: "samarraSpiral",
          alt: "The spiral Malwiya minaret of Samarra rising above the paved court of the Great Mosque, a visitor watching from the shade of the wall.",
        },
        narrative: {
          overline: "A capital in the sand",
          title: "The Spiral and the Great Mosque",
          body: [
            "Al-Mu'tasim moved the court out of Baghdad in 836 and laid out a new capital along thirty-five kilometres of the Tigris. The mosque his successor finished here was the largest in the world at the time, and the Malwiya — the minaret that climbs it from the outside in five turning tiers — is the piece everyone recognises.",
            "The court went back to Baghdad in 892, and almost nothing was built over what it left. That is what makes Samarra unusual: not a monument but a whole city plan, with palaces, racecourses, canal lines and street grids still legible on the ground and from the air.",
          ],
          link: { label: "See the heritage", path: "/heritage" },
          image: "samarraMalwiyaArch",
          alt: "The Malwiya minaret of Samarra seen through a brick arch of the Great Mosque, its spiral ramp climbing against the sky.",
          aspect: "16/9",
          badge: {
            icon: "history",
            value: "2007",
            label: "Inscribed on the UNESCO World Heritage List",
          },
        },
        facts: {
          title: "Seeing Samarra",
          lead: "The site is large, flat and mostly open ground. Plan it as a day out of Baghdad.",
          items: [
            {
              icon: "transport",
              title: "Getting there",
              blurb:
                "About 125 km north of Baghdad on the Tigris — roughly two hours by road, and normally done as a day trip with a driver.",
            },
            {
              icon: "history",
              title: "What survives",
              blurb:
                "The Great Mosque enclosure and the Malwiya, the second spiral at Abu Dulaf to the north, and the palace ruins of Qasr al-Ashiq and Balkuwara.",
            },
            {
              icon: "location",
              title: "The Askari shrine",
              blurb:
                "The golden-domed shrine of the tenth and eleventh Imams stands in the modern town, rebuilt after the 2006 bombing.",
            },
            {
              icon: "safety",
              title: "Access",
              blurb:
                "Checkpoints are part of the road here, permissions change, and the ramp up the Malwiya is not always open. Confirm on the day.",
            },
          ],
        },
      },
      {
        slug: "babylon",
        meta: {
          title: "Babylon",
          seoTitle: "Babylon Tours & Ancient Mesopotamia",
          description:
            "Visit Babylon, Hammurabi's capital and a UNESCO World Heritage site: the processional way, the Ishtar Gate replica, what is original and how to get there.",
        },
        hero: {
          chip: "Central Iraq",
          overline: "The Gate of the Gods",
          title: "Babylon",
          lead: "The name has carried for four thousand years. The city is ninety minutes south of Baghdad, and you can walk its processional street.",
          image: "babylonGate",
          alt: "A visitor standing in the arch of the reconstructed Ishtar Gate at Babylon, rows of white bulls and sirrush dragons ranked across the blue-glazed brick.",
        },
        narrative: {
          overline: "Law, walls and legend",
          title: "Where the City Was Invented Twice",
          body: [
            "Babylon was already old when Hammurabi made it the capital of an empire in the eighteenth century BC. His laws — 282 of them, cut into a black stone pillar that now stands in the Louvre — are much of the reason the name still means the beginning of things. Twelve centuries later Nebuchadnezzar rebuilt the city in glazed blue brick, with a processional way running north to the Ishtar Gate.",
            "What stands today is layered. Ancient foundations, the mudbrick core of the walls, a 1980s reconstruction raised directly on top of them and stamped with the name of the ruler who ordered it, and a modern replica of the gate — while the finest original panels have been in Berlin since the early 1900s. Read it as a record of how each age has handled the one before, and the site becomes far more interesting than a ruin.",
          ],
          link: { label: "See the heritage", path: "/heritage" },
          // No image: the only other frames of Babylon here are a portrait of an
          // identifiable visitor and a render with a UNESCO badge burned into it.
          badge: {
            icon: "history",
            value: "2019",
            label: "Inscribed on the UNESCO World Heritage List",
          },
        },
        facts: {
          title: "Reading the site",
          lead: "Babylon rewards a little preparation. Four things worth knowing before you walk in.",
          items: [
            {
              icon: "transport",
              title: "Getting there",
              blurb:
                "Ninety minutes south of Baghdad on the edge of Hillah. Straightforward as a day trip, and often paired with Kufa or Najaf.",
            },
            {
              icon: "history",
              title: "What is original",
              blurb:
                "The lower brick courses are ancient. The crisp walls above them are the 1980s rebuild — a distinction the site does not always make for you.",
            },
            {
              icon: "book",
              title: "What left",
              blurb:
                "Hammurabi's stele is in Paris and the best of the Ishtar Gate is in Berlin. The Iraq Museum in Baghdad holds much of what stayed in the country.",
            },
            {
              icon: "location",
              title: "On the ground",
              blurb:
                "The Lion of Babylon, the processional way, the Greek theatre, and the palace on the ridge above the site, empty and open to the wind.",
            },
          ],
        },
      },
      {
        slug: "ur",
        meta: {
          title: "Ur",
          seoTitle: "Ziggurat of Ur: Visiting Ancient Ur in Iraq",
          description:
            "Visit Ur near Nasiriyah: the 4,000-year-old Ziggurat of Ur-Nammu, the royal tombs and the house of Abraham. Getting there, the best season and what to see.",
        },
        hero: {
          chip: "South Iraq",
          overline: "The First City",
          title: "Ur",
          lead: "A Sumerian port from the age when the Gulf reached further inland, and a ziggurat whose lowest stage has never fallen.",
          image: "urZiggurat",
          alt: "A visitor climbing the great central staircase of the Ziggurat of Ur, buttressed brick terraces rising on either side.",
        },
        narrative: {
          overline: "Sumer",
          title: "Where Writing Learned to Count",
          body: [
            "Ur was a harbour on the Euphrates when the water came much closer, and one of the first places anywhere that people wrote things down — receipts first, then contracts, then everything else. The ziggurat was raised by Ur-Nammu around 2100 BC as the platform of the moon god's temple, and enough of it survives that you can still climb the stair.",
            "Woolley's excavations in the 1920s and 30s opened the royal cemetery, and what came out of it — the lyres, the standard, the headdresses of Puabi's court — is now split between London, Philadelphia and Baghdad. Jewish, Christian and Muslim tradition also places Abraham's birthplace here; the house they show visitors sits a short walk from the ziggurat's foot.",
          ],
          link: { label: "See the heritage", path: "/heritage" },
          image: "homeHero",
          alt: "The Great Ziggurat of Ur seen head-on, its triple ceremonial staircase climbing the buttressed mudbrick terraces from the desert floor.",
          aspect: "16/9",
          badge: {
            icon: "history",
            value: "2016",
            label: "Inscribed with the Ahwar as one of the relict cities of Mesopotamia",
          },
        },
        facts: {
          title: "Standing at Ur",
          lead: "A flat, open site in the desert with almost no shade. Go at either end of the day.",
          items: [
            {
              icon: "transport",
              title: "Getting there",
              blurb:
                "Fifteen kilometres from Nasiriyah and about four hours from Baghdad by road. Coming up from Basra is shorter.",
            },
            {
              icon: "history",
              title: "On the mound",
              blurb:
                "The restored staircases of the ziggurat, the royal cemetery, the moon god's precinct, and the mudbrick lanes of the houses below it.",
            },
            {
              icon: "book",
              title: "Where the finds went",
              blurb:
                "The royal tomb objects are in the British Museum, the Penn Museum and the Iraq Museum. What stayed on site is the architecture.",
            },
            {
              icon: "calendar",
              title: "When",
              blurb:
                "November to March. Midday in summer on unshaded brick is punishing, and the low light is better for the terraces anyway.",
            },
          ],
        },
      },
      {
        slug: "hatra",
        meta: {
          title: "Hatra",
          seoTitle: "Hatra Ruins: Visiting Iraq's Parthian City",
          description:
            "Visit Hatra, the UNESCO-listed Parthian caravan city that held off two Roman sieges: its temple iwans, what to look for, permits and getting there.",
        },
        hero: {
          chip: "North Iraq",
          overline: "The Fortress of the Sun",
          title: "Hatra",
          lead: "A caravan city of the Parthian age that held off two Roman emperors, and whose temples were never pulled down because nobody rebuilt over them.",
          image: "hatraIwans",
          alt: "Visitors on the steps of the great columned temple facade at Hatra, honey-coloured limestone standing to full height against a clear desert sky.",
        },
        narrative: {
          overline: "Parthian frontier",
          title: "The City That Beat Rome Twice",
          body: [
            "Hatra grew rich in the first and second centuries as a caravan stop and a temple city on the border between two empires, and it fortified itself accordingly — a double wall more than two kilometres across, with a religious precinct at the centre where Aramaic, Greek and Iranian gods were worshipped side by side. Trajan besieged it and failed. Septimius Severus tried twice and failed as well.",
            "The Sassanids finally took it in 241, and nothing was ever built over it. That is why the iwans still stand to their full height with the carving intact. The sculpture was attacked in 2015 and the site retaken two years later; it has been on the List of World Heritage in Danger ever since.",
          ],
          link: { label: "See the heritage", path: "/heritage" },
          image: "hatraRuins",
          alt: "The Temple of Maren at Hatra seen from the corner, its colonnade, carved cornice and pedimented central arch standing to full height under a pale desert sky.",
          aspect: "4/3",
          badge: {
            icon: "history",
            value: "1985",
            label: "Iraq's first site inscribed on the UNESCO World Heritage List",
          },
        },
        facts: {
          title: "Visiting Hatra",
          lead: "Remote, unshaded and without facilities. Worth the drive, with the right preparation.",
          items: [
            {
              icon: "transport",
              title: "Getting there",
              blurb:
                "About 110 km south-west of Mosul across open desert. Half a day from the city with a driver, and nothing to buy when you arrive.",
            },
            {
              icon: "safety",
              title: "Before you go",
              blurb:
                "Hatra has been on the List of World Heritage in Danger since 2015. Access depends on permits and on the security picture — check the week you travel, not the month before.",
            },
            {
              icon: "history",
              title: "What to look for",
              blurb:
                "The great iwans of the temple precinct, the Temple of Maren, and the carved heads and masks set into the arches — some damaged in 2015 and under restoration since.",
            },
            {
              icon: "calendar",
              title: "When",
              blurb:
                "Winter and early spring. There is no shade in the precinct, and the stone holds the day's heat well into the evening.",
            },
          ],
        },
      },
      {
        slug: "ashur",
        meta: {
          title: "Ashur",
          seoTitle: "Ashur (Qal'at Sharqat): First Assyrian Capital",
          description:
            "Ashur at Qal'at Sharqat, the first capital of Assyria and a UNESCO site in danger: where it is, what remains, its current status and how to plan a visit.",
        },
        hero: {
          chip: "North Iraq",
          overline: "The First Assyrian Capital",
          title: "Ashur",
          lead: "The city Assyria took its name from, and the god it took the name from — on a bluff above the Tigris, with a dam project still hanging over it.",
          // No image: there is no photograph of Ashur in the library, and every
          // stand-in would be a picture of somewhere else at full width.
        },
        narrative: {
          overline: "Qal'at Sharqat",
          title: "The Capital They Kept Coming Back To",
          body: [
            "Assyria is named for this place, and so is its god. Ashur was settled by the middle of the third millennium BC and stayed the religious centre of the empire long after the kings had moved their government north to Nimrud and then Nineveh. They still came back here to be crowned, and to be buried in vaults under the old palace.",
            "What survives is a temple of Ashur, a ziggurat worn down to its core, royal tombs, and a double wall running along the river bluff. UNESCO inscribed the site in 2003 and placed it on the danger list the same year: a dam proposed downstream would put much of it under water, and the project has been revived more than once since.",
          ],
          link: { label: "See the heritage", path: "/heritage" },
          badge: {
            icon: "history",
            value: "2003",
            label: "Inscribed, and placed on the List of World Heritage in Danger the same year",
          },
        },
        facts: {
          title: "Before you plan Ashur",
          lead: "The least visitable of Iraq's World Heritage sites, and the one whose future is least settled.",
          items: [
            {
              icon: "safety",
              title: "Status",
              blurb:
                "On the List of World Heritage in Danger since the year it was inscribed. Visiting depends on permits and on conditions in Salah al-Din.",
            },
            {
              icon: "transport",
              title: "Where it is",
              blurb:
                "The west bank of the Tigris near Sharqat, roughly 100 km south of Mosul and 300 from Baghdad. There is no visitor infrastructure on site.",
            },
            {
              icon: "history",
              title: "What is there",
              blurb:
                "The temple of Ashur, the eroded core of the ziggurat, the royal tombs, and the city wall along the bluff above the river.",
            },
            {
              icon: "book",
              title: "Where the finds went",
              blurb:
                "Much of what the German excavations lifted between 1903 and 1914 is in Berlin. The rest is in Baghdad.",
            },
          ],
        },
      },
    ],
  },

  privacy: {
    meta: {
      title: "Privacy",
      seoTitle: "Privacy Policy",
      description:
        "What the Iraq Journey website collects, what it does not, and what happens to the trip details you send us on WhatsApp.",
    },
    hero: {
      overline: "Privacy",
      title: "Privacy Policy",
      lead: "A short policy, because this is a short website: it sets no cookies, runs no analytics and sends nothing about you to anyone.",
    },
    updatedLabel: "Last updated",
    updated: "24 August 2026",
    sections: [
      {
        title: "What this site collects",
        body: [
          "Nothing. There is no analytics script, no tracking pixel, no advertising tag and no embedded content from another company. The fonts are served from this site rather than from a font network, so loading a page here does not tell anyone else that you did.",
        ],
      },
      {
        title: "Cookies",
        body: [
          "This site sets no cookies and stores nothing in your browser — no local storage, no session storage, no identifiers of any kind. There is no cookie banner because there is nothing to consent to.",
        ],
      },
      {
        title: "What your browser sends anyway",
        body: [
          "Every request to every website carries your IP address, the page you asked for, the time, and a line identifying your browser. Whoever hosts this site may keep those in server logs for a period, in the ordinary way, to keep the site running and to investigate abuse.",
          "[Placeholder: name the hosting provider, where the servers are, how long access logs are kept and who can read them.]",
        ],
      },
      {
        title: "Search and filters",
        body: [
          "The search on the home page and the filters in the destinations gallery put your choices in the page address — that is why you can bookmark a filtered list or send it to someone. The filtering itself happens in your browser. Nothing about it is recorded here.",
        ],
      },
      {
        title: "When you write to us",
        body: [
          "None of the forms here submit to this website. The contact form and the booking form assemble what you typed into a WhatsApp message and open it, unsent, in your own WhatsApp — you read it and press send yourself. Nothing reaches us, or anyone, until you do.",
          "Once you send it, the message travels through WhatsApp and is subject to WhatsApp's own privacy policy, not this one. It arrives in the ordinary WhatsApp account of the guide who runs this site.",
          "We keep those conversations for as long as it takes to plan and run your trip and to keep a record of what was agreed, then no longer. Ask us to delete a conversation and we will.",
        ],
      },
      {
        title: "The newsletter",
        body: [
          "The signup box in the footer works the same way as the forms: it puts your address into a WhatsApp message for you to send. There is no mailing-list service behind it — the address sits in that conversation, and the journal goes out from the same account. Say the word and you are off the list.",
        ],
      },
      {
        title: "Links to other sites",
        body: [
          "Where we link outward — the visa portal, WhatsApp, our Tripadvisor listing, the licence for the photographs — those sites have their own policies and we have no control over them.",
        ],
      },
      {
        title: "Children",
        body: [
          "This is a general travel site, not directed at children, and it collects nothing from anyone.",
        ],
      },
      {
        title: "Your rights",
        body: [
          "Because we hold nothing about you beyond a conversation you chose to start, there is usually nothing to request, correct or erase. If you have written to us and want that conversation deleted, ask and it will be.",
          "This site is run by Iraq Journey, a private guiding company based in Baghdad. It is not a government body and has no official affiliation; nothing here is issued on behalf of any ministry.",
          "[Placeholder: name the law this operates under and where to direct a complaint.]",
        ],
      },
      {
        title: "Changes to this policy",
        body: [
          "If the site starts doing something it does not do today — measuring visits, taking payments, storing bookings on a server — this page changes before that goes live, and the date at the top changes with it.",
        ],
      },
    ],
    closing: {
      title: "Questions about any of this?",
      lead: "Write to us and ask. Privacy questions get a straight answer.",
      cta: { label: "Contact us", path: "/contact" },
    },
  },

  contact: {
    meta: {
      title: "Contact",
      seoTitle: "Contact Iraq Journey | Plan Your Iraq Tour",
      description:
        "Ask a local Iraq tour guide about a trip, a route, visas or working together. Every question reaches the same guide directly on WhatsApp.",
    },
    hero: {
      overline: "Contact",
      title: "Talk to a real person.",
      lead: "A question about a trip, a group booking or a press request? Same people, same number, in English or Arabic.",
    },
    quick: {
      whatsapp: {
        label: "WhatsApp",
        chip: "Fastest",
        note: "Chat, voice notes, photos. Around the clock, no fixed office hours.",
      },
      call: { label: "Call", note: "The same number as WhatsApp." },
    },
    form: {
      title: "Send us a message",
      lead: "We'll answer on WhatsApp.",
      leadLink: "For trip planning, the trip form gets you a plan faster.",
      privacyLink: "Privacy policy",
      nameLabel: "Your name",
      emailLabel: "Email address",
      topicLabel: "What is it about?",
      messageLabel: "Message",
      submit: "Send message",
      topics: [
        { value: "visit", label: "A question about a trip" },
        { value: "visa", label: "Visas and entry" },
        { value: "press", label: "Press and media" },
        { value: "groups", label: "Groups and custom routes" },
        { value: "partner", label: "Working together" },
      ],
      messageIntro: "Hello! A message from the website contact page:",
      note: "Opens WhatsApp with your message written out. Nothing is sent until you press send.",
    },
    channels: {
      title: "Or write directly",
      cta: "Message us on WhatsApp",
      items: [
        {
          id: "visits",
          icon: "map",
          title: "Planning a trip",
          blurb: "Routes, timings, what a day actually looks like, and what a trip costs.",
        },
        {
          id: "press",
          icon: "book",
          title: "Press and media",
          blurb: "Fixing, interviews and photo requests — including help applying for the site permits filming needs.",
        },
        {
          id: "services",
          icon: "verified",
          title: "Groups and custom routes",
          blurb: "Families, small groups and anyone who wants a route built around one subject.",
        },
        {
          id: "partners",
          icon: "send",
          title: "Working together",
          blurb: "Agencies, other guides and cultural organisations with something to propose.",
        },
      ],
    },
    office: {
      title: "Where we are",
      items: [
        { icon: "location", label: "Based in", value: "Baghdad, Iraq" },
        { icon: "calendar", label: "Hours", value: "24/7 on WhatsApp — no fixed office hours" },
        { icon: "whatsapp", label: "Phone & WhatsApp", value: "+964 770 897 5788" },
      ],
      alt: "The Tigris at Baghdad, gulls wheeling over the water.",
    },
    planning: {
      overline: "Planning a trip?",
      title: "Use the trip form and get a draft itinerary back.",
      cta: "Start my request",
    },
    closing: {
      title: "Ready when you are.",
      primaryCta: "Chat on WhatsApp",
      secondaryCta: "Use the trip form",
    },
  },

  about: {
    meta: {
      title: "About Iraq",
      seoTitle: "About Iraq: Mesopotamia's History & Culture",
      description:
        "Iraq, the land between two rivers, where writing, cities and law began: a short history of Mesopotamia and what travellers find in the country today.",
    },
    hero: {
      overline: "The country",
      title: "About Iraq",
      lead: "Two rivers, six thousand years of cities, four seasons and a coastline you could walk in a morning. Here is the shape of the place.",
      image: "erbilPortrait",
      alt: "The Citadel of Erbil from the air — the walled oval of the old city on its tell, with the streets of modern Erbil radiating out around it.",
    },
    chapters: [
      {
        overline: "The land",
        title: "Between Two Rivers",
        body: [
          "Mesopotamia means the land between the rivers, and the rivers are still the argument the country is built around. The Tigris comes down through Mosul and Baghdad; the Euphrates runs wider and slower through Ramadi and Hilla; they meet at Qurna in the south and finish as the Shatt al-Arab, which reaches the Gulf after another two hundred kilometres.",
          "Everything else arranges itself around that. Mountains in the north-east, where the Zagros rise into the Kurdistan Region and hold snow into spring. Desert and steppe in the west, running to the Syrian and Jordanian borders. And in the south-east the Ahwar — marshes the size of a small country, drained in the 1990s and reflooded after 2003.",
        ],
        image: "basraWaterway",
        alt: "A long wooden boat running down a southern waterway at golden hour, reed banks on either side and the channel opening ahead.",
      },
      {
        overline: "The record",
        title: "Where the First Cities Stood",
        body: [
          "Southern Iraq is where people first wrote things down — not poetry, but receipts, around 3200 BC, on clay. Cities followed, then law, astronomy, the wheeled vehicle, the sixty-minute hour. Sumer, Akkad, Babylon, Assyria and the Abbasid caliphate all ruled from this ground, each on top of the last.",
          "That record is not confined to museums, though the Iraq Museum in Baghdad holds a great deal of it. It is in the ziggurat at Ur, the walls of Babylon, the spiral at Samarra, and in six sites inscribed on the UNESCO World Heritage List.",
        ],
        image: "iraqMuseum",
        alt: "The Assyrian gallery of the Iraq Museum in Baghdad, winged lamassu bulls and carved stone reliefs flanking the hall as visitors look down it.",
      },
      {
        overline: "The country today",
        title: "Forty-Odd Million People",
        body: [
          "Iraq is a federal republic of eighteen governorates, one of which — the Kurdistan Region, four governorates in the north-east — has its own parliament and security forces. Arabic and Kurdish are both official; Turkmen, Syriac and Armenian are spoken and recognised too.",
          "Most visitors meet the country through its hospitality before anything else. You will be offered tea within an hour of arriving, and the offer is not a formality.",
        ],
        image: "baghdadMonument",
        alt: "The Al-Shaheed Martyr's Monument in Baghdad, the Iraqi flag furled at the centre of its split turquoise dome.",
      },
    ],
    facts: {
      overline: "At a glance",
      title: "The Practical Shape of It",
      lead: "Figures are approximate and move; the geography does not.",
      items: [
        { icon: "location", label: "Capital", value: "Baghdad", note: "On the Tigris, founded 762 CE" },
        { icon: "language", label: "Official languages", value: "Arabic, Kurdish" },
        { icon: "payments", label: "Currency", value: "Iraqi dinar (IQD)", note: "Cash economy; bring US dollars to change" },
        { icon: "calendar", label: "Time zone", value: "UTC+3", note: "No daylight saving" },
        { icon: "map", label: "Governorates", value: "18", note: "Including the four of the Kurdistan Region" },
        { icon: "history", label: "World Heritage sites", value: "6", note: "Hatra, Ashur, Samarra, Erbil, the Ahwar, Babylon" },
      ],
    },
    closing: {
      overline: "Where next",
      title: "Start with a place",
      lead: "The country reads better through one city than through a summary. Pick somewhere, or start with the practical side.",
      primaryCta: { label: "Browse destinations", path: "/destinations" },
      secondaryCta: { label: "Plan your trip", path: "/plan/visa" },
    },
  },

  experiences: {
    meta: {
      title: "Experiences",
      seoTitle: "Things to Do in Iraq: Tours & Experiences",
      description:
        "Things to do in Iraq: ancient ruins, masgouf by the Tigris, Kurdistan mountain trails, shrines, marsh boat trips and Baghdad's book market.",
    },
    hero: {
      overline: "Ways to travel",
      title: "Experiences",
      lead: "Iraq rewards the specific. Not “a tour of the country” so much as a week of particular things — a temple at dawn, a fish on the riverbank, a boat before the wind picks up.",
      image: "heritageHero",
      alt: "The Temple of Maren at Hatra in low golden sun, its Corinthian colonnade and central arch rising above a foreground of spring wildflowers under a deep blue sky.",
    },
    intro: {
      title: "Six ways in",
      body: [
        "Most itineraries mix two or three of these. The archaeology is the reason many people come and rarely the thing they talk about afterwards — that tends to be a meal, or a conversation, or an hour on the water.",
      ],
    },
    cards: [
      {
        category: "Archaeology",
        title: "The first cities",
        blurb:
          "Ur, Babylon, Samarra, Hatra and Ashur, each of them a capital of something. Go early or late; the middle of the day is for museums.",
        image: "urZiggurat",
        alt: "A visitor climbing the great central staircase of the Ziggurat of Ur, buttressed brick terraces rising on either side.",
      },
      {
        category: "Food",
        title: "Masgouf and the long lunch",
        blurb:
          "Carp split and stood around an open fire, kubba, dolma, and the tea that follows all of it. Eating is the national pastime and the fastest way in.",
        image: "masgoufCuisine",
        focus: "bottom",
        alt: "A whole masgouf fish split and grilled over wood, served on a bed of fresh herbs with flatbread and lemon.",
      },
      {
        category: "Outdoors",
        title: "The high country",
        blurb:
          "Gorges, waterfalls and walking country in the Kurdistan Region, best from March to May and again through the autumn.",
        image: "kurdistanMountains",
        alt: "Travellers at a railing on a high viewpoint in the Kurdistan mountains, ridgelines fading one behind another into the evening haze.",
      },
      {
        category: "Pilgrimage",
        title: "The shrine cities",
        blurb:
          "Najaf, Karbala, Kadhimiya and Samarra draw millions a year. The courtyards are open to visitors of any faith, with a little care over dress.",
        image: "kadhimiyaShrine",
        alt: "The gilded minarets and golden dome of the Kadhimiya shrine in Baghdad, a visitor standing before them in the forecourt.",
      },
      {
        category: "Wildlife",
        title: "Mornings in the Ahwar",
        blurb:
          "Out at first light in a mashoof, between reed islands, with buffalo in the shallows and half of the birds of two continents passing overhead.",
        image: "ahwarSunrise",
        alt: "Travellers seated low in a long wooden boat running down a marsh channel at golden hour, reed banks slipping past on either side.",
      },
      {
        category: "City life",
        title: "Markets and bookshops",
        blurb:
          "Al-Mutanabbi Street on a Friday, the copper souk, and the tea houses where the argument has been running since the 1950s.",
        image: "baghdadStreet",
        alt: "Mutanabbi Street in Baghdad in the afternoon, colonnaded brick arcades lining the book market as people walk the paved street.",
      },
    ],
    closing: {
      overline: "Put it together",
      title: "One country, a week at a time",
      lead: "Pick the thread that interests you and build the trip around it — the destinations gallery is arranged for exactly that.",
      primaryCta: { label: "Browse destinations", path: "/destinations" },
      secondaryCta: { label: "See the heritage", path: "/heritage" },
    },
  },

  plan: {
    hub: {
      meta: {
        title: "Before you go",
        seoTitle: "Travelling to Iraq: Visa, Safety, Seasons, Transport",
        description:
          "What to know before you travel to Iraq: who gets a visa on arrival, how safety and checkpoints work, the best months to come and how to get around.",
      },
      hero: {
        overline: "Before you go",
        title: "Everything to know before you land.",
        lead: "Visas, safety, seasons and getting around, answered by people who live here.",
      },
      tocLabel: "On this page",
      askCta: "Ask a question",
      readMore: "Read the full guide",
      sections: [
        {
          id: "visa",
          title: "Visa",
          intro:
            "Most visitors get a visa on landing. Some nationalities can apply online before they fly, and everyone else applies through an Iraqi embassy or consulate.",
          path: "/plan/visa",
          items: [
            {
              question: "Who can get a visa on arrival?",
              answer:
                "Citizens of a long list of countries, including the EU states, the UK, the US, Canada and Australia, are issued a visa at the counter at Baghdad, Erbil, Basra or Najaf airports. Selected nationalities can also apply online for an e-visa.",
            },
            {
              question: "How do I apply?",
              answer:
                "On arrival, bring a passport with at least six months left on it, proof of onward or return travel, and the fee in cash. For an e-visa, apply through the Ministry of Foreign Affairs portal (evisa.mofa.gov.iq) before you fly.",
            },
            {
              question: "What does it cost, and how long does it take?",
              answer:
                "The visa on arrival is currently around $75, paid in clean US dollar notes. Allow thirty to sixty minutes at the counter, longer when several flights land together.",
            },
            {
              question: "Is Kurdistan different?",
              answer:
                "A federal visa, including one issued on arrival, is valid across the whole country. A visa issued by the Kurdistan Regional Government covers the Region only.",
            },
          ],
          callout: {
            title: "Not sure which applies to you?",
            lead: "Send us your nationality and dates.",
            cta: "Ask about visas",
            target: "whatsapp",
          },
        },
        {
          id: "safety",
          title: "Safety",
          intro:
            "Iraq is not one security environment but several. The Kurdistan Region has been stable for years; federal Iraq is visited routinely now, with more structure. Read your own government's advisory before you commit, and again the week you leave.",
          path: "/plan/safety",
          items: [
            {
              question: "Which areas do you travel to?",
              answer:
                "Baghdad, Babylon, Samarra, Najaf, Ur and the southern marshes in federal Iraq, and Erbil and the mountains in the Kurdistan Region.",
            },
            {
              question: "How are permits and checkpoints handled?",
              answer:
                "Site permits are arranged before you arrive, and your driver knows the routes. Checkpoints are frequent and routine: carry your original passport and visa, not a photocopy.",
            },
            {
              question: "What happens if something goes wrong?",
              answer:
                "Your guide is with you through the trip. Keep the emergency numbers: police 104, ambulance 122, civil defence 115. Register with your embassy when you arrive, and check that your insurance names Iraq and covers medical evacuation.",
            },
          ],
          quote: true,
          callout: {
            title: "Travelling solo?",
            lead: "Tell us about your trip and we'll talk it through.",
            cta: "Ask about safety",
            target: "whatsapp",
          },
        },
        {
          id: "when",
          title: "When to visit",
          intro: "Spring and autumn are the most comfortable. Summer is possible, but plan around the heat.",
          path: "/plan/when-to-visit",
          items: [
            {
              question: "Festivals worth planning around",
              answer:
                "Newroz on 21 March, the new year celebrated across Kurdistan with bonfires on the hillsides. In autumn the date harvest comes in across the south.",
            },
          ],
          seasons: [
            { months: "Mar to May", name: "Spring", blurb: "Mild and green. The best window of the year." },
            { months: "Oct to Nov", name: "Autumn", blurb: "Warm days and crisp evenings. The other best window." },
            {
              months: "Dec to Feb",
              name: "Winter",
              blurb: "Cool in the south, cold in the north, with snow on the mountains. The marshes are at their best.",
            },
            {
              months: "Jun to Sep",
              name: "Summer",
              blurb: "Often above 45°C in Baghdad and the south. The Kurdish highlands stay ten to fifteen degrees cooler.",
            },
          ],
          callout: {
            title: "Not sure about your dates?",
            lead: "We'll tell you what to expect that month.",
            cta: "Ask about dates",
            target: "whatsapp",
          },
        },
        {
          id: "around",
          title: "Getting around",
          intro:
            "The distances are long and the sites are scattered. Most trips fly between the hubs and drive from each one, with a private car and driver between stops.",
          path: "/plan/getting-around",
          items: [
            {
              question: "Between regions",
              answer:
                "Domestic flights link Baghdad, Erbil, Basra and Najaf daily: an hour in the air against five or six on the road. The overnight Baghdad–Basra sleeper train is the slow, scenic alternative.",
            },
            {
              question: "In the cities",
              answer:
                "Careem and local apps work well in Baghdad, Erbil and Basra and settle the fare before you get in. Street taxis are everywhere; agree the price first.",
            },
            {
              question: "What's included in a trip?",
              answer:
                "Your own guide, a private driver and vehicle between every stop, and site permits arranged before you arrive. Everything else is set out in your draft itinerary.",
            },
          ],
          callout: {
            title: "Ready to plan?",
            lead: "We'll handle the transport in your itinerary.",
            cta: "Start my trip request",
            target: "book",
          },
        },
      ],
      quoteSource: "Tripadvisor review",
      closing: {
        title: "Still have a question?",
        lead: "Ask us on WhatsApp. A real person answers, in English or Arabic.",
        primaryCta: "Plan on WhatsApp",
        secondaryCta: "Use the trip form",
      },
    },
    nav: {
      heading: "Journey guide",
      blurb: "Essential travel info",
      nextLabel: "Next step",
      items: [
        { icon: "visa", label: "Visa requirements", path: "/plan/visa" },
        { icon: "safety", label: "Safety & security", path: "/plan/safety" },
        { icon: "sun", label: "Weather & timing", path: "/plan/when-to-visit" },
        { icon: "transport", label: "Transportation", path: "/plan/getting-around" },
      ],
    },
    disclaimer:
      "Entry rules, fees, opening hours and road conditions all change. Treat this as a starting point and confirm the detail with your nearest Iraqi embassy or your operator before you book.",

    visa: {
      meta: {
        title: "Visa assistance",
        seoTitle: "Iraq Visa on Arrival & e-Visa Guide",
        description:
          "How to get an Iraq visa: visa on arrival, the official e-visa portal and embassy applications, with requirements for each and answers to common questions.",
      },
      hero: {
        overline: "Entry guide",
        title: "Visa Assistance",
        lead: "Getting into Iraq is more straightforward than most people expect. There are three routes in, and which one applies to you depends on your passport.",
      },
      intro: {
        title: "Three ways in",
        body: [
          "Most visitors now arrive on a visa issued at the airport. A growing number of nationalities can apply online before they fly, and everyone else applies through an Iraqi embassy or consulate — a slower route, but a well-worn one.",
          "One federal visa covers the whole country, including the Kurdistan Region. The reverse is not true: a visa issued by the Kurdistan Regional Government is valid only in the Region and does not admit you to federal Iraq.",
        ],
      },
      routes: {
        voa: {
          icon: "flight",
          chip: "Most visitors",
          title: "Visa on arrival",
          blurb:
            "Citizens of a long list of countries — the EU states, the UK, the US, Canada, Australia and others — can be issued a visa at the counter on landing at Baghdad, Erbil, Basra or Najaf. Allow thirty to sixty minutes, longer when several flights land together.",
          requirements: [
            "A passport with at least six months left on it",
            "Proof of onward or return travel",
            "The fee in cash US dollars — currently around $75, in clean notes",
          ],
        },
        evisa: {
          icon: "verified",
          chip: "Before you fly",
          title: "E-visa",
          blurb:
            "Selected nationalities can apply through the Ministry of Foreign Affairs portal and arrive with approval already in hand. Worth doing if your itinerary is tight or your carrier asks to see a visa at check-in.",
          cta: { label: "Ministry of Foreign Affairs portal", path: "https://evisa.mofa.gov.iq" },
        },
      },
      embassy: {
        icon: "location",
        title: "Embassy and consular visas",
        blurb:
          "If neither route covers your passport, you apply in person or by post through the nearest Iraqi embassy or consulate. Requirements vary by mission and by visa class, so ask them directly rather than relying on a summary — including this one.",
        cta: { label: "Ask us about your case", path: "/contact" },
      },
      faq: {
        title: "Questions we get asked",
        items: [
          {
            question: "How long does the visa on arrival take?",
            answer:
              "Usually between thirty and sixty minutes, depending on how many flights have just landed. Having the fee ready in exact change speeds it up more than anything else.",
          },
          {
            question: "Is travel insurance required?",
            answer:
              "It is not demanded of every nationality at the border, but travel here without it is a bad idea. Check that your policy names Iraq explicitly and that it covers medical evacuation.",
          },
          {
            question: "Can I travel to the Kurdistan Region on the same visa?",
            answer:
              "Yes. A federal visa, including one issued on arrival, is valid across the whole country. A Kurdistan-issued visa is not — it covers the Region only.",
          },
          {
            question: "Do I need a guide or a tour operator?",
            answer:
              "Not as a matter of law in most of the country, but outside the Kurdistan Region a reputable operator makes the practical side — checkpoints, permits at archaeological sites, drivers who know the roads — very much easier.",
          },
        ],
      },
    },

    safety: {
      meta: {
        title: "Safety & travel",
        seoTitle: "Is Iraq Safe to Visit? Travel Safety Tips",
        description:
          "Is Iraq safe for tourists? Where things stand, what to expect at checkpoints, how to behave at religious sites and the emergency numbers to keep.",
      },
      hero: {
        overline: "Travel advisory",
        title: "Safe Passages",
        lead: "Security has improved considerably, and the practical picture varies by region. Here is what to expect, and what is expected of you.",
      },
      landscape: {
        title: "The current picture",
        body: [
          "Iraq is not one security environment but several. The Kurdistan Region has been stable for years and is straightforward for independent travel. Federal Iraq — Baghdad, the southern shrine cities, the archaeological south — is visited routinely now, but with more structure: a local operator, a driver who knows the route, and attention to current advice.",
          "Read your own government's travel advisory before you commit, and read it again the week you leave. Advisories move, and so do the conditions behind them.",
        ],
        cards: [
          {
            icon: "verified",
            title: "The Kurdistan Region",
            blurb:
              "Erbil, Sulaymaniyah and Duhok have their own security services and a long record of hosting visitors. Independent travel here is normal.",
          },
          {
            icon: "map",
            title: "Federal Iraq",
            blurb:
              "Baghdad, Babylon, Najaf, Ur and the marshes are all visited regularly, and are best arranged through an operator who handles permits and checkpoints for you.",
          },
        ],
      },
      customs: {
        title: "Respecting local custom",
        body: [
          "Iraqi hospitality is not a slogan — you will be fed, offered tea, and asked where you are from more times than you can count. Meeting it halfway is both good manners and the simplest security measure there is.",
        ],
        items: [
          {
            title: "Dress",
            blurb:
              "Cover shoulders and knees. At shrines and mosques women should carry a headscarf; an abaya is usually lent at the gate where one is required.",
          },
            {
            title: "Photography",
            blurb:
              "Ask before photographing anyone, and take no for an answer. Never photograph checkpoints, military positions or government buildings.",
          },
          {
            title: "In public",
            blurb:
              "Public affection is out of place. Accepting tea is not optional so much as inevitable — take it, and take your time over it.",
          },
        ],
      },
      emergency: {
        title: "Emergency numbers",
        note: "Register with your embassy when you arrive, and keep a paper copy of your passport and visa on you.",
        lines: [
          { label: "Police", number: "104" },
          { label: "Ambulance", number: "122" },
          { label: "Civil defence", number: "115" },
        ],
      },
      tips: {
        title: "Worth knowing",
        items: [
          {
            icon: "safety",
            title: "Insurance",
            blurb: "Check the policy names Iraq and covers medical evacuation. Many standard policies exclude it.",
          },
          {
            icon: "transport",
            title: "Checkpoints",
            blurb: "Frequent, routine and usually polite. Carry your original passport and visa, not a photocopy.",
          },
          {
            icon: "payments",
            title: "Cash",
            blurb: "Cards are accepted in little beyond the big hotels. Bring clean, new US dollars to change.",
          },
        ],
      },
    },

    when: {
      meta: {
        title: "When to visit",
        seoTitle: "Best Time to Visit Iraq: Weather by Season",
        description:
          "The best time to visit Iraq is spring or autumn. What each season is like in Baghdad, Erbil and Basra, what summer heat means, and the case for winter.",
      },
      hero: {
        overline: "Seasonal guide",
        title: "When to Visit",
        lead: "Snow on the Zagros, desert in the west, marshes in the south-east: one country, several climates, and two seasons that suit all of them at once.",
      },
      intro: {
        title: "Timing your journey",
        body: [
          "The short answer is spring or autumn. Between March and May and again in October and November the heat is manageable, the light is good and a full day on an unshaded archaeological site is a pleasure rather than an ordeal.",
          "The rest of the year is not closed — it just asks you to plan around it. The north stays cool through summer; the south is at its most atmospheric in winter.",
        ],
      },
      seasons: [
        {
          icon: "sprout",
          chip: "Prime season",
          name: "Spring",
          months: "March to May",
          body: "The best window of the year. Winter has let go and the summer has not arrived, and the north is transformed — the valleys of Kurdistan turn green, the wildflowers come out across the hillsides, and Newroz fills the third week of March with fires and dancing.",
          climate: [
            { place: "Baghdad", range: "15–30°C" },
            { place: "Erbil", range: "10–25°C" },
          ],
          image: "kurdistanMountains",
          alt: "Travellers at a railing on a high viewpoint in the Kurdistan mountains, ridgelines fading one behind another into the evening haze.",
          caption: { place: "Kurdistan Region", title: "Evening over the northern valleys" },
          highlights: [
            {
              icon: "map",
              title: "Walking in Kurdistan",
              blurb: "Rawanduz, the gorges above it and the high roads beyond are at their best before the heat.",
            },
            {
              icon: "history",
              title: "Babylon on foot",
              blurb: "The processional way and the walls, without the summer glare that shortens every visit.",
            },
            {
              icon: "calendar",
              title: "Newroz",
              blurb: "The Kurdish new year on 21 March — bonfires on the hillsides, and the whole region out in colour.",
            },
          ],
        },
        {
          icon: "eco",
          chip: "The other window",
          name: "Autumn",
          months: "October and November",
          body: "The heat breaks, the air turns clear and the evenings get crisp. This is the season for the centre and the south: full days at Ur, Uruk and Babylon, and the light on the mudbrick an hour before sunset that every photographer comes for.",
          climate: [
            { place: "Najaf", range: "18–33°C" },
            { place: "Baghdad", range: "16–31°C" },
          ],
          image: "urZiggurat",
          alt: "A visitor climbing the great central staircase of the Ziggurat of Ur, buttressed brick terraces rising on either side.",
          caption: { place: "Dhi Qar", title: "On the great staircase at Ur" },
          highlights: [
            {
              icon: "history",
              title: "The Sumerian south",
              blurb: "Ur and its neighbours, comfortably, in daylight that lasts long enough to see them properly.",
            },
            {
              icon: "restaurant",
              title: "Date harvest",
              blurb: "The groves of the south come in through autumn, and every market smells of it.",
            },
            {
              icon: "eco",
              title: "The marshes refill",
              blurb: "Water levels recover after the summer draw-down, and the migratory birds start to arrive.",
            },
          ],
        },
      ],
      offSeason: [
        {
          icon: "sun",
          name: "Summer",
          months: "June to September",
          body: "Central and southern Iraq regularly passes 45°C, and touring in it is genuinely punishing. Not impossible — just a different trip.",
          listTitle: "If you come anyway",
          items: [
            "Stay north. The Kurdish highlands sit ten to fifteen degrees cooler than Baghdad.",
            "Move at either end of the day: out before nine, back out after five.",
            "Give the middle of the day to museums, and drink far more water than feels necessary.",
          ],
        },
        {
          icon: "snowflake",
          name: "Winter",
          months: "December to February",
          body: "Cool in the south, properly cold in the north, with snow on the mountains and rain that can turn unpaved site tracks to mud.",
          listTitle: "What it is good for",
          items: [
            "The marshes at Chibayish — cool, misty and at their most atmospheric.",
            "Snow in the Zagros, and the ski slope at Korek above Rawanduz.",
            "Samarra, Hatra and Babylon with almost nobody else there.",
          ],
        },
      ],
    },

    transport: {
      meta: {
        title: "Getting around",
        seoTitle: "Getting Around Iraq: Flights, Drivers & Trains",
        description:
          "How to travel around Iraq: domestic flights, private drivers, the Baghdad–Basra sleeper train and ride-hailing apps between cities and sites.",
      },
      hero: {
        overline: "Transport guide",
        title: "Getting Around",
        lead: "The distances are long and the sites are scattered. Flying between the hubs and driving from each one is how most itineraries are built.",
      },
      intro: {
        title: "Modes of travel",
        body: [
          "Four options cover almost every itinerary: fly between the big cities, hire a car and driver for the day trips out of them, take the sleeper if you want the journey to be part of the trip, and use ride-hailing apps within cities.",
          "Self-drive is possible in the Kurdistan Region and rare elsewhere. Most visitors to federal Iraq travel with a driver, which also smooths the checkpoints.",
        ],
      },
      modes: [
        {
          icon: "flight",
          chip: "Fastest",
          title: "Domestic flights",
          blurb:
            "Iraqi Airways and a handful of regional carriers link Baghdad, Erbil, Basra and Najaf daily. An hour in the air against five or six on the road makes this the backbone of most itineraries.",
          cta: { label: "See the destinations", path: "/destinations" },
        },
        {
          icon: "transport",
          chip: "Most flexible",
          title: "Car and driver",
          blurb:
            "Hired by the day, with fuel and the driver's time included. The right way to do Babylon from Baghdad, Ur from Nasiriyah, or Hatra from Mosul.",
        },
        {
          icon: "train",
          chip: "Slow and worth it",
          title: "The sleeper south",
          blurb:
            "The overnight Baghdad–Basra service still runs. Book a sleeper compartment, watch the palm groves go past at dusk, and arrive in the morning.",
        },
        {
          icon: "phone",
          chip: "In the cities",
          title: "Taxis and ride-hailing",
          blurb:
            "Careem and local apps work well in Baghdad, Erbil and Basra, and settle the fare before you get in. Street taxis are everywhere; agree the price first.",
          apps: ["Careem", "Baly", "Otaxi"],
        },
      ],
      times: {
        title: "Journey times",
        lead: "Approximate door-to-door durations between the main hubs. Road times assume daylight and normal checkpoint traffic.",
        columns: { route: "Route", flight: "Flight", car: "Car", train: "Train" },
        rows: [
          { route: "Baghdad → Erbil", flight: "1h", car: "5h 30m", train: null },
          { route: "Baghdad → Basra", flight: "1h 10m", car: "6h 30m", train: "10h overnight" },
          { route: "Baghdad → Najaf", flight: "45m", car: "2h 30m", train: null },
          { route: "Erbil → Sulaymaniyah", flight: null, car: "2h 45m", train: null },
          { route: "Basra → Nasiriyah (Ur)", flight: null, car: "2h 30m", train: null },
        ],
      },
    },
  },

  heritage: {
    meta: {
      title: "UNESCO Heritage",
      seoTitle: "UNESCO World Heritage Sites in Iraq",
      description:
        "Iraq's UNESCO World Heritage sites: Babylon, Samarra, Hatra, Ashur, Erbil Citadel and the Ahwar marshes with Ur. History and guided visits to each.",
    },
    hero: {
      overline: "World Heritage series",
      title: "Iraq's Eternal Heritage Sites",
      lead: "Journey through the six UNESCO-recognised jewels of Mesopotamia, where the dawn of human history is etched into every stone and silhouette.",
      alt: "The Temple of Maren at Hatra in low golden sun, its Corinthian colonnade and central arch rising above a foreground of spring wildflowers under a deep blue sky.",
      scrollLabel: "Scroll to discover",
    },
    bento: {
      overline: "Inscribed by UNESCO",
      title: "The Six Pillars of Civilisation",
      lead: "Each site represents a unique epoch in the human narrative, from the first cities of Sumer to the Abbasid architectural wonders.",
    },
    sites: [
      {
        name: "Babylon",
        slug: "babylon",
        inscribed: "Inscribed 2019",
        blurb: "The capital of the Neo-Babylonian Empire and seat of Hammurabi's code.",
        image: "babylonWalls",
        alt: "A visitor sitting on the brick steps at Babylon, the reconstructed walls and crenellated towers of the city rising behind him.",
        span: "wide",
      },
      {
        name: "Samarra Archaeological City",
        slug: "samarra",
        inscribed: "Inscribed 2007",
        blurb: "The Abbasid capital, crowned by the spiralling Malwiya minaret.",
        image: "samarraMalwiya",
        alt: "A visitor looking up at the spiral Malwiya minaret of Samarra from the shadow of the enclosure wall, the brick tiers of the tower rising beyond the arcade.",
        span: "narrow",
      },
      {
        name: "Hatra",
        slug: "hatra",
        inscribed: "Inscribed 1985",
        blurb: "A fortified Parthian trading city where Greco-Roman and Eastern architecture meet.",
        image: "hatraRuins",
        alt: "The temple facade at Hatra seen straight on, its pedimented Greco-Roman colonnade and arched centre standing intact against a pale desert sky.",
        span: "narrow",
      },
      {
        name: "The Ahwar of Southern Iraq",
        slug: "the-marshes",
        inscribed: "Inscribed 2016",
        blurb: "Refuge of biodiversity and the relict landscape of the Mesopotamian cities.",
        image: "ahwarMarshes",
        alt: "A visitor reaching out to a water buffalo at the edge of the Ahwar at golden hour, the rest of the herd standing in the shallows behind it.",
        span: "wide",
      },
      {
        name: "Erbil Citadel",
        slug: "erbil",
        inscribed: "Inscribed 2014",
        blurb: "Eight thousand years of unbroken settlement, stacked into one mound above the city.",
        image: "destinationsHero",
        alt: "The Citadel of Erbil from below, an unbroken run of brick facades and an arched gate along the crown of the tell above its bare slope.",
        span: "wide",
      },
      {
        name: "Ashur",
        slug: "ashur",
        inscribed: "Inscribed 2003",
        blurb:
          "The first Assyrian capital, and the city the empire took its name from. On the danger list ever since.",
        span: "narrow",
      },
    ],
    timeline: {
      overline: "Six millennia",
      title: "Timeline of Sovereignty",
      entries: [
        {
          year: "4000 BCE",
          title: "Sumerian Era",
          blurb: "Birth of writing and the first city-states like Ur.",
        },
        {
          year: "1800 BCE",
          title: "First Babylonian Empire",
          blurb: "Hammurabi codifies the first written laws of humankind.",
        },
        {
          year: "700 BCE",
          title: "Assyrian Zenith",
          blurb: "Nineveh becomes the largest city on earth and a seat of scholarship.",
        },
        {
          year: "800 CE",
          title: "Abbasid Caliphate",
          blurb: "The Golden Age of science and Samarra's expansion.",
        },
      ],
    },
    conservation: {
      overline: "Conservation efforts",
      title: "Preserving the Echoes of Antiquity",
      lead: "In partnership with UNESCO and global archaeological institutes, Iraq is leading a transformative preservation initiative. Our goal is not just to maintain stones, but to restore the cultural soul of the region through advanced laser scanning and community-led restoration.",
      pillars: [
        {
          icon: "verified",
          title: "3D Digital Archiving",
          blurb: "Creating millimetre-accurate digital twins of vulnerable ruins.",
        },
        {
          icon: "eco",
          title: "Eco-Tourism Integration",
          blurb: "Sustainable visitor pathways that minimise environmental impact.",
        },
      ],
      statValue: "85%",
      statBlurb:
        "Of historical sites in Babylon are under active monitoring and preservation programmes.",
      alt: "An archaeologist at an excavation site holding an inscribed clay tablet in both hands, its cuneiform wedges still sharp in the dried clay.",
    },
    callout: {
      overline: "Heritage trails",
      title: "Plan Your Pilgrimage",
      lead: "Explore the cradle of civilization with curated heritage trails designed for the modern explorer. Experience history where it happened.",
      primaryCta: "Browse the destinations",
    },
  },
} satisfies SiteContent;
