export type Language = "en" | "es";

export const LANGUAGE_STORAGE_KEY = "oceania-careers-lang";

export const LANGUAGE_OPTIONS: ReadonlyArray<{
  code: Language;
  label: string;
}> = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
];

export type TeamKey =
  | "all"
  | "hotel"
  | "food"
  | "marine";

export type LocationKey = "all" | "sea" | "miami";

export type RoleDefinition = {
  id: string;
  canonicalTitle: string;
  teamKey: Exclude<TeamKey, "all">;
  locationKey: Exclude<LocationKey, "all">;
  scheduleKey: "fullTime" | "seasonal";
  copy: Record<
    Language,
    {
      title: string;
      summary: string;
      tag: string;
    }
  >;
};

export const ROLES: RoleDefinition[] = [
  {
    id: "life-guard",
    canonicalTitle: "Life-Guard",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "seasonal",
    copy: {
      en: {
        title: "Life-Guard",
        summary:
          "Help guests feel confident, cared for, and ready to enjoy every day onboard.",
        tag: "Guest care",
      },
      es: {
        title: "Salvavidas",
        summary:
          "Ayude a los huéspedes a sentirse seguros, atendidos y listos para disfrutar cada día a bordo.",
        tag: "Atención al huésped",
      },
    },
  },
  {
    id: "room-attendant",
    canonicalTitle: "Room Attendant",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Room Attendant",
        summary:
          "Create calm, considered spaces that make every guest feel at home.",
        tag: "Care in detail",
      },
      es: {
        title: "Camarero(a) de Camarote",
        summary:
          "Cree espacios serenos y cuidados que hagan que cada huésped se sienta como en casa.",
        tag: "Cuidado en el detalle",
      },
    },
  },
  {
    id: "cruise-staff",
    canonicalTitle: "Cruise Staff",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Cruise Staff",
        summary:
          "Bring energy, organization, and warmth to the moments guests remember.",
        tag: "People first",
      },
      es: {
        title: "Personal de Crucero",
        summary:
          "Aporte energía, organización y calidez a los momentos que los huéspedes recuerdan.",
        tag: "Las personas primero",
      },
    },
  },
  {
    id: "gift-shop-staff",
    canonicalTitle: "Gift Shop Staff",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "seasonal",
    copy: {
      en: {
        title: "Gift Shop Staff",
        summary:
          "Help guests find thoughtful keepsakes and useful essentials along the way.",
        tag: "Guest connection",
      },
      es: {
        title: "Personal de Tienda de Regalos",
        summary:
          "Ayude a los huéspedes a encontrar recuerdos especiales y artículos esenciales durante el viaje.",
        tag: "Conexión con el huésped",
      },
    },
  },
  {
    id: "massage-therapist",
    canonicalTitle: "Massage Therapist",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Massage Therapist",
        summary:
          "Create restorative experiences with skill, presence, and genuine care.",
        tag: "Wellness",
      },
      es: {
        title: "Terapeuta de Masajes",
        summary:
          "Brinde experiencias reparadoras con destreza, presencia y cuidado genuino.",
        tag: "Bienestar",
      },
    },
  },
  {
    id: "housekeeper",
    canonicalTitle: "Housekeeper",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Housekeeper",
        summary:
          "Keep the spaces behind the welcome running beautifully and reliably.",
        tag: "Quiet excellence",
      },
      es: {
        title: "Ama de Llaves / Limpieza",
        summary:
          "Mantenga impecables y en perfecto orden los espacios detrás de cada bienvenida.",
        tag: "Excelencia discreta",
      },
    },
  },
  {
    id: "child-care",
    canonicalTitle: "Child Care",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "seasonal",
    copy: {
      en: {
        title: "Child Care",
        summary: "Give younger guests a safe, curious, and memorable time onboard.",
        tag: "Family care",
      },
      es: {
        title: "Cuidado Infantil",
        summary:
          "Ofrezca a los huéspedes más jóvenes una experiencia segura, curiosa e inolvidable a bordo.",
        tag: "Cuidado familiar",
      },
    },
  },
  {
    id: "cleaner",
    canonicalTitle: "Cleaner",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Cleaner",
        summary:
          "Take pride in the small details that keep every shared space welcoming.",
        tag: "Make it shine",
      },
      es: {
        title: "Personal de Limpieza",
        summary:
          "Enorgullézcase de los pequeños detalles que mantienen acogedor cada espacio común.",
        tag: "Que brille",
      },
    },
  },
  {
    id: "bell-staff",
    canonicalTitle: "Bell Staff",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Bell Staff",
        summary: "Be one of the first friendly faces guests meet and remember.",
        tag: "Warm welcome",
      },
      es: {
        title: "Botones",
        summary:
          "Sea uno de los primeros rostros amables que los huéspedes conocen y recuerdan.",
        tag: "Cálida bienvenida",
      },
    },
  },
  {
    id: "medical-staff",
    canonicalTitle: "Medical Staff",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Medical Staff",
        summary:
          "Bring professionalism and compassion to guest and crew wellbeing.",
        tag: "Trusted care",
      },
      es: {
        title: "Personal Médico",
        summary:
          "Aporte profesionalismo y compasión al bienestar de los huéspedes y la tripulación.",
        tag: "Cuidado confiable",
      },
    },
  },
  {
    id: "retail",
    canonicalTitle: "Retail",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Retail",
        summary: "Pair thoughtful service with a strong eye for what guests value.",
        tag: "Curated moments",
      },
      es: {
        title: "Ventas y Tiendas",
        summary:
          "Combine un servicio atento con gran criterio para lo que los huéspedes valoran.",
        tag: "Momentos curados",
      },
    },
  },
  {
    id: "purser",
    canonicalTitle: "Purser",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Purser",
        summary:
          "Bring clear communication and steady judgment to guest operations.",
        tag: "Steady hands",
      },
      es: {
        title: "Sobrecargo (Purser)",
        summary:
          "Aporte comunicación clara y criterio firme a las operaciones de huéspedes.",
        tag: "Manos firmes",
      },
    },
  },
  {
    id: "chief-purser",
    canonicalTitle: "Chief Purser",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Chief Purser",
        summary:
          "Lead the onboard guest administration team with care and precision.",
        tag: "Lead well",
      },
      es: {
        title: "Sobrecargo en Jefe",
        summary:
          "Lidere al equipo de administración de huéspedes a bordo con cuidado y precisión.",
        tag: "Liderar bien",
      },
    },
  },
  {
    id: "cruise-director",
    canonicalTitle: "Cruise Director",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Cruise Director",
        summary:
          "Shape the rhythm of the day and create a sense of belonging onboard.",
        tag: "Set the tone",
      },
      es: {
        title: "Director(a) de Crucero",
        summary:
          "Marque el ritmo del día y cree un sentido de pertenencia a bordo.",
        tag: "Marcar el tono",
      },
    },
  },
  {
    id: "front-desk",
    canonicalTitle: "Front Desk",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Front Desk",
        summary:
          "Make every question feel welcome and every answer feel considered.",
        tag: "First hello",
      },
      es: {
        title: "Recepción",
        summary:
          "Haga que cada consulta sea bienvenida y que cada respuesta sea cuidada.",
        tag: "Primer saludo",
      },
    },
  },
  {
    id: "gpa-store",
    canonicalTitle: "GPA Store",
    teamKey: "hotel",
    locationKey: "sea",
    scheduleKey: "seasonal",
    copy: {
      en: {
        title: "GPA Store",
        summary:
          "Keep the guest essentials moving with a helpful, organized approach.",
        tag: "Always ready",
      },
      es: {
        title: "Almacén GPA",
        summary:
          "Mantenga el flujo de artículos esenciales para los huéspedes con orden y disposición.",
        tag: "Siempre listo",
      },
    },
  },
  {
    id: "waiter",
    canonicalTitle: "Waiter",
    teamKey: "food",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Waiter",
        summary:
          "Turn thoughtful service into a dining experience guests talk about.",
        tag: "Table craft",
      },
      es: {
        title: "Mesero(a)",
        summary:
          "Convierta un servicio atento en una experiencia gastronómica memorable.",
        tag: "Arte en la mesa",
      },
    },
  },
  {
    id: "chef",
    canonicalTitle: "Chef",
    teamKey: "food",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Chef",
        summary: "Bring focus, technique, and curiosity to every plate.",
        tag: "Culinary craft",
      },
      es: {
        title: "Chef",
        summary: "Aporte enfoque, técnica y curiosidad a cada plato.",
        tag: "Oficio culinario",
      },
    },
  },
  {
    id: "executive-chef",
    canonicalTitle: "Executive Chef",
    teamKey: "food",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Executive Chef",
        summary:
          "Lead a kitchen culture grounded in quality, respect, and consistency.",
        tag: "Lead with taste",
      },
      es: {
        title: "Chef Ejecutivo",
        summary:
          "Lidere una cultura culinaria basada en la calidad, el respeto y la constancia.",
        tag: "Liderar con sabor",
      },
    },
  },
  {
    id: "sous-chef",
    canonicalTitle: "Sous Chef",
    teamKey: "food",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Sous Chef",
        summary:
          "Support an ambitious galley team and help every service run beautifully.",
        tag: "Kitchen rhythm",
      },
      es: {
        title: "Sous Chef",
        summary:
          "Apoye a un equipo de cocina exigente y ayude a que cada servicio fluya con excelencia.",
        tag: "Ritmo de cocina",
      },
    },
  },
  {
    id: "head-waiter",
    canonicalTitle: "Head Waiter",
    teamKey: "food",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Head Waiter",
        summary:
          "Set a generous, precise standard for the dining room and the team.",
        tag: "Service lead",
      },
      es: {
        title: "Jefe(a) de Comedor",
        summary:
          "Establezca un estándar generoso y preciso para el salón y su equipo.",
        tag: "Líder de servicio",
      },
    },
  },
  {
    id: "bartender",
    canonicalTitle: "Bartender",
    teamKey: "food",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Bartender",
        summary:
          "Create a welcoming atmosphere one thoughtful pour and conversation at a time.",
        tag: "Good spirits",
      },
      es: {
        title: "Bartender",
        summary:
          "Cree un ambiente acogedor con cada preparación cuidada y cada conversación.",
        tag: "Buen espíritu",
      },
    },
  },
  {
    id: "engine-storekeeper",
    canonicalTitle: "Engine Storekeeper",
    teamKey: "marine",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Engine Storekeeper",
        summary:
          "Keep the technical stores organized, accurate, and ready for the team.",
        tag: "Ready stores",
      },
      es: {
        title: "Pañolero(a) de Máquinas",
        summary:
          "Mantenga el inventario técnico organizado, preciso y listo para el equipo.",
        tag: "Suministros listos",
      },
    },
  },
  {
    id: "hotel-storekeeper",
    canonicalTitle: "Hotel Storekeeper",
    teamKey: "marine",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Hotel Storekeeper",
        summary:
          "Make sure the right supplies reach the right teams at the right time.",
        tag: "Make it happen",
      },
      es: {
        title: "Pañolero(a) de Hotel",
        summary:
          "Asegure que los suministros correctos lleguen al equipo indicado en el momento oportuno.",
        tag: "Hacerlo posible",
      },
    },
  },
  {
    id: "electrician",
    canonicalTitle: "Electrician",
    teamKey: "marine",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Electrician",
        summary:
          "Keep the systems that support everyday life onboard safe and dependable.",
        tag: "Power the promise",
      },
      es: {
        title: "Electricista",
        summary:
          "Mantenga seguros y confiables los sistemas que sostienen la vida diaria a bordo.",
        tag: "Impulsar la promesa",
      },
    },
  },
  {
    id: "deckhand-able-seaman",
    canonicalTitle: "Deckhand / Able Seaman",
    teamKey: "marine",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Deckhand / Able Seaman",
        summary: "Bring practical seamanship and calm teamwork to every watch.",
        tag: "Steady hands",
      },
      es: {
        title: "Marinero de Cubierta",
        summary:
          "Aporte marinería práctica y trabajo en equipo sereno en cada guardia.",
        tag: "Manos firmes",
      },
    },
  },
  {
    id: "security-officer",
    canonicalTitle: "Security Officer",
    teamKey: "marine",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Security Officer",
        summary:
          "Help protect the people and spaces that make the journey possible.",
        tag: "Keep watch",
      },
      es: {
        title: "Oficial de Seguridad",
        summary:
          "Ayude a proteger a las personas y los espacios que hacen posible el viaje.",
        tag: "Vigilar con cuidado",
      },
    },
  },
  {
    id: "technical-support",
    canonicalTitle: "Technical Support",
    teamKey: "marine",
    locationKey: "sea",
    scheduleKey: "fullTime",
    copy: {
      en: {
        title: "Technical Support",
        summary:
          "Solve the technical details that keep crew and guest experiences moving.",
        tag: "Make it work",
      },
      es: {
        title: "Soporte Técnico",
        summary:
          "Resuelva los detalles técnicos que mantienen en marcha la experiencia de tripulación y huéspedes.",
        tag: "Hacerlo funcionar",
      },
    },
  },
];

export type TranslationCopy = {
  utility: {
    tagline: string;
    candidateAccess: string;
    candidateAccessToast: string;
    languageMenuAria: string;
  };
  header: {
    openNav: string;
    closeNav: string;
    homeAria: string;
    wordmarkDetail: string;
    navAria: string;
  };
  nav: Array<{ label: string; href: string }>;
  hero: {
    eyebrow: string;
    title: string;
    lede: string;
    exploreRoles: string;
    meetPeople: string;
    note: string;
    imageAria: string;
    openRolesCount: (count: number) => string;
    stampSub: string;
  };
  culture: {
    artAria: string;
    labelTitle: string;
    labelSub: string;
    kicker: string;
    title: string;
    body: string;
    principles: Array<{ title: string; body: string }>;
  };
  people: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    headingCopy: string;
    cards: Array<{
      small: string;
      title: string;
      body: string;
      alt: string;
    }>;
  };
  quote: {
    aria: string;
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    text: string;
    attribution: string;
  };
  search: {
    sectionAria: string;
    searchLabel: string;
    searchPlaceholder: string;
    teamLabel: string;
    locationLabel: string;
    findButton: string;
    meta: (shown: number, total: number) => string;
    searchToastSome: (count: number) => string;
    searchToastNone: string;
    teams: Record<TeamKey, string>;
    locations: Record<LocationKey, string>;
    schedules: Record<"fullTime" | "seasonal", string>;
  };
  vacancies: {
    kicker: string;
    title: string;
    headingCopy: string;
    listAria: string;
    emptyKicker: string;
    emptyTitle: string;
    emptySub: string;
    asideTitle: string;
    disciplinesCount: string;
    disciplinesLabel: string;
    applyToRole: (roleTitle: string) => string;
    selectToast: (roleTitle: string) => string;
  };
  apply: {
    kicker: string;
    title: string;
    body: string;
    steps: Array<{ number: string; title: string; body: string }>;
    formKicker: string;
    formTitle: string;
    applyingFor: string;
    sections: {
      personal: string;
      emergency: string;
      education: string;
      occupation: string;
      reference: string;
      documents: string;
      acknowledgement: string;
    };
    acknowledgementBody: string;
    fields: {
      firstName: string;
      firstNamePlaceholder: string;
      lastName: string;
      lastNamePlaceholder: string;
      middleName: string;
      middleNamePlaceholder: string;
      position: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      gender: string;
      optionalPlaceholder: string;
      dateOfBirth: string;
      placeOfBirth: string;
      height: string;
      weight: string;
      bodyComplexion: string;
      hairColor: string;
      eyeColor: string;
      nationality: string;
      religion: string;
      language: string;
      address: string;
      city: string;
      country: string;
      postalCode: string;
      homePhone: string;
      cellPhone: string;
      emergencyName: string;
      emergencyContactNumber: string;
      emergencyContactAddress: string;
      schoolName: string;
      schoolLocation: string;
      schoolYears: string;
      schoolYearsPlaceholder: string;
      company: string;
      organization: string;
      selfEmployed: string;
      employer: string;
      dateEmployed: string;
      dateEmployedPlaceholder: string;
      workPhone: string;
      salaryRate: string;
      workAddress: string;
      workCity: string;
      province: string;
      workPostalCode: string;
      positionHeld: string;
      dutiesPerformed: string;
      supervisorNameTitle: string;
      reasonForLeaving: string;
      mayContactEmployer: string;
      selectOption: string;
      yesOption: string;
      noOption: string;
      referenceName: string;
      referenceTitle: string;
      referenceCompany: string;
      referencePhone: string;
      resumeLabel: string;
      noteLabel: string;
      notePlaceholder: string;
      ackCheck: string;
      authCheck: string;
      truthCheck: string;
    };
    submitIdle: string;
    submitSending: string;
    submitDone: string;
    status: {
      alreadySubmittedForm: string;
      alreadySubmittedEmail: string;
      resumeTooLarge: string;
      resumeInvalidType: string;
      sending: string;
      success: (name: string) => string;
      error: string;
    };
  };
  footer: {
    brandDescription: string;
    groups: Array<{ title: string; links: string[] }>;
    linkToast: (link: string) => string;
    copyright: string;
  };
};

export const translations: Record<Language, TranslationCopy> = {
  en: {
    utility: {
      tagline: "Careers, considered",
      candidateAccess: "Candidate access",
      candidateAccessToast: "Candidate access is for this presentation only.",
      languageMenuAria: "Select language",
    },
    header: {
      openNav: "Open navigation",
      closeNav: "Close navigation",
      homeAria: "Oceania Cruises careers home",
      wordmarkDetail: "Careers & Shipboard Excellence",
      navAria: "Careers navigation",
    },
    nav: [
      { label: "Open roles", href: "#open-roles" },
      { label: "Apply now", href: "#apply-now" },
      { label: "Life at sea", href: "#life-at-sea" },
      { label: "Our fleet", href: "#shore-teams" },
      { label: "Our values", href: "#our-values" },
    ],
    hero: {
      eyebrow: "Your World. Your Way.® · Oceania Cruises",
      title: "Make the journey matter.",
      lede: "Join an intimate fleet dedicated to destination immersion, warm residential hospitality, and The Finest Cuisine at Sea®.",
      exploreRoles: "Explore Open Roles",
      meetPeople: "Meet the people",
      note: "Shipboard · Fleet Operations · The Finest Cuisine at Sea® · Shore Teams",
      imageAria: "A calm coastline at first light",
      openRolesCount: (count) => `${count} open roles`,
      stampSub: "Across Marina, Vista, Allura & shore teams",
    },
    culture: {
      artAria: "Blue water and distant shore",
      labelTitle: "Allura & Vista Class Fleet",
      labelSub: "Intimate & Luxurious",
      kicker: "Our Philosophy",
      title: "Hospitality as an art form.",
      body: "Aboard our mid-sized luxury ships — Marina, Riviera, Sirena, Nautica, Regatta, Insignia, Vista, and Allura — our crew-to-guest ratio ensures unmatched warmth. We foster an environment where true hospitality, curiosity for global ports, and culinary mastery come first.",
      principles: [
        {
          title: "Destination Immersion",
          body: "Connect guests to rich cultures with curiosity and respect.",
        },
        {
          title: "The Finest Cuisine at Sea®",
          body: "Uphold culinary craftsmanship inspired by master chef traditions.",
        },
        {
          title: "Residential Warmth",
          body: "Deliver gracious, country-club casual luxury without pretense.",
        },
      ],
    },
    people: {
      kicker: "The craft behind the voyage",
      titleLine1: "Excellence in",
      titleLine2: "Every Discipline.",
      headingCopy:
        "From our galley galleons to the bridge and shoreside headquarters, every team plays an indispensable part in curating unforgettable journeys.",
      cards: [
        {
          small: "Hotel & Guest Experience",
          title: "Intuitive, Gracious Service.",
          body: "From stateroom attendants to purser staff, creating seamless moments of ease across every deck.",
          alt: "Mediterranean coast",
        },
        {
          small: "Culinary Arts",
          title: "The Finest Cuisine at Sea®.",
          body: "Collaborate in world-class kitchens serving artisanal, made-to-order dining across specialty venues.",
          alt: "Japan culinary and culture",
        },
        {
          small: "Marine & Technical",
          title: "Precision Seamanship.",
          body: "Navigating intimate harbors and scenic waterways with the highest safety, engineering, and environmental standards.",
          alt: "Nordic fjords and navigation",
        },
      ],
    },
    quote: {
      aria: "Team member quote",
      kicker: "A note from the team",
      titleLine1: "The details",
      titleLine2: "are the culture.",
      text: "I came for the sea and stayed for the standard. People here notice the small things — and they notice when you are ready for more.",
      attribution:
        "Marisol R. · Guest Services Manager · 7 years with Oceania",
    },
    search: {
      sectionAria: "Search open roles",
      searchLabel: "Search roles",
      searchPlaceholder: "Title, team, or keyword",
      teamLabel: "Team",
      locationLabel: "Location",
      findButton: "Find roles",
      meta: (shown, total) =>
        `${shown} of ${total} roles shown · New opportunities added regularly`,
      searchToastSome: (count) => `${count} open roles match your search.`,
      searchToastNone: "No roles match those filters yet.",
      teams: {
        all: "All teams",
        hotel: "Hotel & guest service",
        food: "Food & beverage",
        marine: "Marine deck & engineering",
      },
      locations: {
        all: "All locations",
        sea: "At sea",
        miami: "Miami, FL",
      },
      schedules: {
        fullTime: "Full-time · Shipboard",
        seasonal: "Seasonal contract",
      },
    },
    vacancies: {
      kicker: "Your next chapter",
      title: "Open roles",
      headingCopy:
        "The work is varied. The standard is shared. Find the place where your experience can make a visible difference.",
      listAria: "Open positions",
      emptyKicker: "Keep looking",
      emptyTitle: "No roles found",
      emptySub: "Try a broader search",
      asideTitle: "Ready when you are.",
      disciplinesCount: "4",
      disciplinesLabel: "disciplines hiring now",
      applyToRole: (roleTitle) => `Apply to ${roleTitle}`,
      selectToast: (roleTitle) =>
        `${roleTitle} selected. Proceeding to application form.`,
    },
    apply: {
      kicker: "Start a conversation",
      title: "A good next step is still a step.",
      body: "Share a little about yourself and the team will help find the right place to begin. You do not need to have every answer before you apply.",
      steps: [
        {
          number: "01",
          title: "Tell us your story",
          body: "A few details are enough for this first hello.",
        },
        {
          number: "02",
          title: "Meet your future team",
          body: "We make space for a real conversation.",
        },
      ],
      formKicker: "Careers & Talent Acquisition",
      formTitle: "Application for Employment",
      applyingFor: "Applying for:",
      sections: {
        personal: "Personal information",
        emergency: "Emergency contact",
        education: "Educational background",
        occupation: "Occupation history",
        reference: "Reference",
        documents: "Supporting documents",
        acknowledgement: "Acknowledgement & authorization",
      },
      acknowledgementBody:
        "I certify that all answers given here are true and complete to the best of my knowledge. I authorize investigation of all statements contained in this application as may be necessary in arriving at an employment decision. In the event of employment, I understand that false or misleading information given in my application or interview may result in discharge.",
      fields: {
        firstName: "First name",
        firstNamePlaceholder: "FIRST NAME",
        lastName: "Last name",
        lastNamePlaceholder: "LAST NAME",
        middleName: "Middle name",
        middleNamePlaceholder: "MIDDLE NAME",
        position: "Position applying for",
        email: "Email address",
        emailPlaceholder: "you@example.com",
        phone: "Phone number",
        phonePlaceholder: "+1 555 000 0000",
        gender: "Gender",
        optionalPlaceholder: "Optional",
        dateOfBirth: "Date of birth",
        placeOfBirth: "Place of birth",
        height: "Height",
        weight: "Weight",
        bodyComplexion: "Body complexion",
        hairColor: "Hair color",
        eyeColor: "Eye color",
        nationality: "Nationality",
        religion: "Religion",
        language: "Language or dialect",
        address: "Address",
        city: "City",
        country: "Country",
        postalCode: "Postal code",
        homePhone: "Home phone",
        cellPhone: "Cell phone",
        emergencyName: "Person to contact",
        emergencyContactNumber: "Contact number",
        emergencyContactAddress: "Contact address",
        schoolName: "School name",
        schoolLocation: "Location",
        schoolYears: "Year attended and years",
        schoolYearsPlaceholder: "Example: 2018–2022",
        company: "Company",
        organization: "Organization",
        selfEmployed: "Self-employed",
        employer: "Employer",
        dateEmployed: "Date employed",
        dateEmployedPlaceholder: "From – to",
        workPhone: "Work phone",
        salaryRate: "Salary rate",
        workAddress: "Work address",
        workCity: "Work city",
        province: "Province",
        workPostalCode: "Postal code",
        positionHeld: "Position",
        dutiesPerformed: "Duty performed",
        supervisorNameTitle: "Supervisor name and title",
        reasonForLeaving: "Reason for leaving",
        mayContactEmployer: "May we contact them?",
        selectOption: "Select",
        yesOption: "Yes",
        noOption: "No",
        referenceName: "Name",
        referenceTitle: "Title",
        referenceCompany: "Company",
        referencePhone: "Phone",
        resumeLabel: "Resume · PDF, DOC, or DOCX",
        noteLabel: "Anything else you would like us to know",
        notePlaceholder:
          "Share your experience, point of view, or what you are curious about.",
        ackCheck: "I have read and understand this acknowledgement.",
        authCheck: "I authorize the investigation described above.",
        truthCheck:
          "I confirm that the information I provide is complete and accurate.",
      },
      submitIdle: "Send my application",
      submitSending: "Sending application…",
      submitDone: "Application submitted",
      status: {
        alreadySubmittedForm:
          "Only one application can be submitted from this form.",
        alreadySubmittedEmail:
          "Only one application can be submitted from this email address.",
        resumeTooLarge: "Please keep your resume under 8 MB.",
        resumeInvalidType:
          "Please attach a PDF, DOC, or DOCX resume, or leave the resume field blank.",
        sending: "Sending your application securely…",
        success: (name) =>
          `Thank you${name ? `, ${name}` : ""}. Your application was emailed for review.`,
        error:
          "We could not send your application right now. Please try again shortly.",
      },
    },
    footer: {
      brandDescription:
        "Your World. Your Way.® Delivering The Finest Cuisine at Sea® and immersive destination experiences across a fleet of intimate, luxurious ships.",
      groups: [
        {
          title: "For candidates",
          links: ["Open roles", "Life at sea", "How we hire", "Benefits"],
        },
        {
          title: "Our teams",
          links: [
            "Guest experience",
            "Culinary",
            "Shipboard",
            "Shore operations",
          ],
        },
        {
          title: "Connect",
          links: [
            "Candidate support",
            "Accessibility",
            "Privacy",
            "Guest access",
          ],
        },
      ],
      linkToast: (link) => `${link} is part of this presentation.`,
      copyright: "© 2026 Oceania Cruise Line·",
    },
  },
  es: {
    utility: {
      tagline: "Carreras con propósito",
      candidateAccess: "Acceso para candidatos",
      candidateAccessToast:
        "El acceso para candidatos es solo para esta presentación.",
      languageMenuAria: "Seleccionar idioma",
    },
    header: {
      openNav: "Abrir navegación",
      closeNav: "Cerrar navegación",
      homeAria: "Inicio de carreras de Oceania Cruises",
      wordmarkDetail: "Carreras y Excelencia a Bordo",
      navAria: "Navegación de carreras",
    },
    nav: [
      { label: "Vacantes abiertas", href: "#open-roles" },
      { label: "Postular ahora", href: "#apply-now" },
      { label: "Vida en el mar", href: "#life-at-sea" },
      { label: "Nuestra flota", href: "#shore-teams" },
      { label: "Nuestros valores", href: "#our-values" },
    ],
    hero: {
      eyebrow: "Your World. Your Way.® · Oceania Cruises",
      title: "Haz que el viaje importe.",
      lede: "Únete a una flota íntima dedicada a la inmersión en cada destino, la cálida hospitalidad residencial y La Mejor Cocina en el Mar®.",
      exploreRoles: "Explorar vacantes",
      meetPeople: "Conoce al equipo",
      note: "A bordo · Operaciones de Flota · La Mejor Cocina en el Mar® · Equipos en Tierra",
      imageAria: "Una costa tranquila al amanecer",
      openRolesCount: (count) => `${count} vacantes abiertas`,
      stampSub: "En Marina, Vista, Allura y equipos en tierra",
    },
    culture: {
      artAria: "Agua azul y costa lejana",
      labelTitle: "Flota Clase Allura y Vista",
      labelSub: "Íntima y Lujosa",
      kicker: "Nuestra Filosofía",
      title: "La hospitalidad como forma de arte.",
      body: "A bordo de nuestros barcos de lujo de tamaño mediano — Marina, Riviera, Sirena, Nautica, Regatta, Insignia, Vista y Allura — la proporción de tripulación por huésped garantiza una calidez incomparable. Fomentamos un entorno donde la verdadera hospitalidad, la curiosidad por los puertos del mundo y la maestría culinaria son lo primero.",
      principles: [
        {
          title: "Inmersión en el Destino",
          body: "Conecte a los huéspedes con culturas ricas con curiosidad y respeto.",
        },
        {
          title: "La Mejor Cocina en el Mar®",
          body: "Mantenga la artesanía culinaria inspirada en tradiciones de grandes maestros.",
        },
        {
          title: "Calidez Residencial",
          body: "Ofrezca lujo cordial y relajado sin pretensiones.",
        },
      ],
    },
    people: {
      kicker: "El oficio detrás del viaje",
      titleLine1: "Excelencia en",
      titleLine2: "Cada Disciplina.",
      headingCopy:
        "Desde nuestras cocinas hasta el puente y las oficinas en tierra, cada equipo cumple un papel indispensable para crear viajes inolvidables.",
      cards: [
        {
          small: "Hotelería y Experiencia del Huésped",
          title: "Servicio Intuitivo y Cordial.",
          body: "Desde asistentes de camarote hasta el equipo de sobrecargo, creando momentos de comodidad impecable en cada cubierta.",
          alt: "Costa mediterránea",
        },
        {
          small: "Artes Culinarias",
          title: "La Mejor Cocina en el Mar®.",
          body: "Colabore en cocinas de clase mundial que ofrecen gastronomía artesanal preparada al momento en restaurantes de especialidad.",
          alt: "Cultura y gastronomía de Japón",
        },
        {
          small: "Marina y Área Técnica",
          title: "Navegación de Precisión.",
          body: "Navegando puertos íntimos y rutas escénicas con los más altos estándares de seguridad, ingeniería y cuidado ambiental.",
          alt: "Fiordos nórdicos y navegación",
        },
      ],
    },
    quote: {
      aria: "Cita de un miembro del equipo",
      kicker: "Una nota del equipo",
      titleLine1: "Los detalles",
      titleLine2: "son la cultura.",
      text: "Vine por el mar y me quedé por el estándar. Aquí la gente nota las pequeñas cosas, y también nota cuando estás listo para más.",
      attribution:
        "Marisol R. · Gerente de Servicios al Huésped · 7 años en Oceania",
    },
    search: {
      sectionAria: "Buscar vacantes abiertas",
      searchLabel: "Buscar puestos",
      searchPlaceholder: "Título, equipo o palabra clave",
      teamLabel: "Equipo",
      locationLabel: "Ubicación",
      findButton: "Buscar puestos",
      meta: (shown, total) =>
        `Mostrando ${shown} de ${total} vacantes · Se agregan nuevas oportunidades con regularidad`,
      searchToastSome: (count) =>
        `${count} vacantes abiertas coinciden con tu búsqueda.`,
      searchToastNone: "Aún no hay vacantes que coincidan con esos filtros.",
      teams: {
        all: "Todos los equipos",
        hotel: "Hotelería y atención al huésped",
        food: "Alimentos y bebidas",
        marine: "Cubierta marina e ingeniería",
      },
      locations: {
        all: "Todas las ubicaciones",
        sea: "En el mar",
        miami: "Miami, FL",
      },
      schedules: {
        fullTime: "Tiempo completo · A bordo",
        seasonal: "Contrato de temporada",
      },
    },
    vacancies: {
      kicker: "Tu próximo capítulo",
      title: "Vacantes abiertas",
      headingCopy:
        "El trabajo es variado. El estándar es compartido. Encuentra el lugar donde tu experiencia pueda marcar una diferencia visible.",
      listAria: "Puestos disponibles",
      emptyKicker: "Sigue explorando",
      emptyTitle: "No se encontraron vacantes",
      emptySub: "Intenta con una búsqueda más amplia",
      asideTitle: "Listos cuando tú lo estés.",
      disciplinesCount: "4",
      disciplinesLabel: "disciplinas contratando ahora",
      applyToRole: (roleTitle) => `Postular a ${roleTitle}`,
      selectToast: (roleTitle) =>
        `${roleTitle} seleccionado. Pasando al formulario de solicitud.`,
    },
    apply: {
      kicker: "Inicia una conversación",
      title: "Un buen siguiente paso sigue siendo un paso.",
      body: "Cuéntanos un poco sobre ti y el equipo te ayudará a encontrar el lugar adecuado para comenzar. No necesitas tener todas las respuestas antes de postular.",
      steps: [
        {
          number: "01",
          title: "Cuéntanos tu historia",
          body: "Unos pocos datos bastan para este primer saludo.",
        },
        {
          number: "02",
          title: "Conoce a tu futuro equipo",
          body: "Creamos espacio para una conversación real.",
        },
      ],
      formKicker: "Carreras y Adquisición de Talento",
      formTitle: "Solicitud de Empleo",
      applyingFor: "Postulando para:",
      sections: {
        personal: "Información personal",
        emergency: "Contacto de emergencia",
        education: "Formación académica",
        occupation: "Historial laboral",
        reference: "Referencia",
        documents: "Documentos de respaldo",
        acknowledgement: "Reconocimiento y autorización",
      },
      acknowledgementBody:
        "Certifico que todas las respuestas proporcionadas aquí son verdaderas y completas según mi leal saber y entender. Autorizo la investigación de todas las declaraciones contenidas en esta solicitud según sea necesario para tomar una decisión de contratación. En caso de ser contratado, comprendo que la información falsa o engañosa brindada en mi solicitud o entrevista puede resultar en el despido.",
      fields: {
        firstName: "Nombre",
        firstNamePlaceholder: "NOMBRE",
        lastName: "Apellido",
        lastNamePlaceholder: "APELLIDO",
        middleName: "Segundo nombre",
        middleNamePlaceholder: "SEGUNDO NOMBRE",
        position: "Puesto al que postula",
        email: "Correo electrónico",
        emailPlaceholder: "tu@ejemplo.com",
        phone: "Número de teléfono",
        phonePlaceholder: "+1 555 000 0000",
        gender: "Género",
        optionalPlaceholder: "Opcional",
        dateOfBirth: "Fecha de nacimiento",
        placeOfBirth: "Lugar de nacimiento",
        height: "Estatura",
        weight: "Peso",
        bodyComplexion: "Complexión física",
        hairColor: "Color de cabello",
        eyeColor: "Color de ojos",
        nationality: "Nacionalidad",
        religion: "Religión",
        language: "Idioma o dialecto",
        address: "Dirección",
        city: "Ciudad",
        country: "País",
        postalCode: "Código postal",
        homePhone: "Teléfono residencial",
        cellPhone: "Teléfono celular",
        emergencyName: "Persona de contacto",
        emergencyContactNumber: "Número de contacto",
        emergencyContactAddress: "Dirección de contacto",
        schoolName: "Nombre de la institución",
        schoolLocation: "Ubicación",
        schoolYears: "Año de ingreso y años cursados",
        schoolYearsPlaceholder: "Ejemplo: 2018–2022",
        company: "Empresa",
        organization: "Organización",
        selfEmployed: "Trabajador independiente",
        employer: "Empleador",
        dateEmployed: "Fechas de empleo",
        dateEmployedPlaceholder: "Desde – hasta",
        workPhone: "Teléfono del trabajo",
        salaryRate: "Salario",
        workAddress: "Dirección laboral",
        workCity: "Ciudad laboral",
        province: "Provincia / Estado",
        workPostalCode: "Código postal",
        positionHeld: "Cargo desempeñado",
        dutiesPerformed: "Funciones realizadas",
        supervisorNameTitle: "Nombre y cargo del supervisor",
        reasonForLeaving: "Motivo de salida",
        mayContactEmployer: "¿Podemos contactarlos?",
        selectOption: "Seleccionar",
        yesOption: "Sí",
        noOption: "No",
        referenceName: "Nombre",
        referenceTitle: "Cargo",
        referenceCompany: "Empresa",
        referencePhone: "Teléfono",
        resumeLabel: "Currículum · PDF, DOC o DOCX",
        noteLabel: "Algo más que desees compartir con nosotros",
        notePlaceholder:
          "Comparte tu experiencia, perspectiva o lo que te despierta curiosidad.",
        ackCheck: "He leído y comprendo este reconocimiento.",
        authCheck: "Autorizo la investigación descrita anteriormente.",
        truthCheck:
          "Confirmo que la información que proporciono es completa y exacta.",
      },
      submitIdle: "Enviar mi solicitud",
      submitSending: "Enviando solicitud…",
      submitDone: "Solicitud enviada",
      status: {
        alreadySubmittedForm:
          "Solo se puede enviar una solicitud desde este formulario.",
        alreadySubmittedEmail:
          "Solo se puede enviar una solicitud desde esta dirección de correo electrónico.",
        resumeTooLarge: "Por favor mantén tu currículum por debajo de 8 MB.",
        resumeInvalidType:
          "Adjunta un currículum en PDF, DOC o DOCX, o deja el campo en blanco.",
        sending: "Enviando tu solicitud de forma segura…",
        success: (name) =>
          `Gracias${name ? `, ${name}` : ""}. Tu solicitud fue enviada por correo para revisión.`,
        error:
          "No pudimos enviar tu solicitud en este momento. Por favor inténtalo nuevamente en breve.",
      },
    },
    footer: {
      brandDescription:
        "Your World. Your Way.® Ofreciendo La Mejor Cocina en el Mar® y experiencias inmersivas en cada destino a bordo de una flota de barcos íntimos y lujosos.",
      groups: [
        {
          title: "Para candidatos",
          links: [
            "Vacantes abiertas",
            "Vida en el mar",
            "Cómo contratamos",
            "Beneficios",
          ],
        },
        {
          title: "Nuestros equipos",
          links: [
            "Experiencia del huésped",
            "Culinaria",
            "A bordo",
            "Operaciones en tierra",
          ],
        },
        {
          title: "Conectar",
          links: [
            "Soporte al candidato",
            "Accesibilidad",
            "Privacidad",
            "Acceso para huéspedes",
          ],
        },
      ],
      linkToast: (link) => `${link} forma parte de esta presentación.`,
      copyright: "© 2026 Oceania Cruise Line·",
    },
  },
};
