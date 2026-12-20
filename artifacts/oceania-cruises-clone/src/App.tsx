import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronDown,
  ChevronUp,
  Menu,
  Search,
  X,
} from "lucide-react";
import {
  submitCareerApplication,
  type CareerApplication,
} from "@workspace/api-client-react";
import { ErrorBoundary } from "@/components/error-boundary";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  LANGUAGE_OPTIONS,
  LANGUAGE_STORAGE_KEY,
  ROLES,
  translations,
  type Language,
  type LocationKey,
  type TeamKey,
} from "@/i18n";
import NotFound from "@/pages/not-found";
import { Route, Switch, useLocation, Router as WouterRouter } from "wouter";

const queryClient = new QueryClient();
const BASE_URL = import.meta.env.BASE_URL;
const asset = (name: string) => `${BASE_URL}${name}`;
const MAX_RESUME_SIZE = 8 * 1024 * 1024;

type ToastSetter = (message: string) => void;

type LocalizedRole = {
  id: string;
  canonicalTitle: string;
  teamKey: Exclude<TeamKey, "all">;
  locationKey: Exclude<LocationKey, "all">;
  title: string;
  team: string;
  location: string;
  schedule: string;
  summary: string;
  tag: string;
};

type FormStatusState =
  | null
  | {
    type:
    | "alreadySubmittedForm"
    | "alreadySubmittedEmail"
    | "resumeTooLarge"
    | "resumeInvalidType"
    | "sending"
    | "error";
  }
  | { type: "success"; name: string };

const teamKeys: TeamKey[] = ["all", "hotel", "food", "marine"];
const locationKeys: LocationKey[] = ["all", "sea", "miami"];

const applicationDetailFields = [
  "middleName",
  "gender",
  "dateOfBirth",
  "placeOfBirth",
  "height",
  "weight",
  "bodyComplexion",
  "hairColor",
  "eyeColor",
  "address",
  "city",
  "country",
  "postalCode",
  "homePhone",
  "cellPhone",
  "nationality",
  "religion",
  "language",
  "emergencyName",
  "emergencyContactAddress",
  "emergencyContactNumber",
  "schoolName",
  "schoolLocation",
  "schoolYears",
  "company",
  "organization",
  "selfEmployed",
  "employer",
  "dateEmployed",
  "workPhone",
  "salaryRate",
  "workAddress",
  "workCity",
  "province",
  "workPostalCode",
  "positionHeld",
  "dutiesPerformed",
  "supervisorNameTitle",
  "reasonForLeaving",
  "mayContactEmployer",
  "referenceName",
  "referenceTitle",
  "referenceCompany",
  "referencePhone",
  "acknowledgement",
  "authorizeInvestigation",
  "truthfulness",
] as const;

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const [, base64 = ""] = result.split(",", 2);
      if (!base64) {
        reject(new Error("Unable to read the resume."));
        return;
      }
      resolve(base64);
    };
    reader.onerror = () =>
      reject(reader.error ?? new Error("Unable to read the resume."));
    reader.readAsDataURL(file);
  });
}

function getResumeType(file: File): CareerApplication["resumeType"] | null {
  const knownTypes: Record<string, CareerApplication["resumeType"]> = {
    "application/pdf": "application/pdf",
    "application/msword": "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  };
  if (file.type in knownTypes) return knownTypes[file.type];

  const extension = file.name.split(".").pop()?.toLowerCase();
  if (extension === "pdf") return "application/pdf";
  if (extension === "doc") return "application/msword";
  if (extension === "docx") {
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  }
  return null;
}

function LanguageSelector({
  language,
  onSelect,
  ariaLabel,
}: {
  language: Language;
  onSelect: (language: Language) => void;
  ariaLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const currentOption =
    LANGUAGE_OPTIONS.find((option) => option.code === language) ??
    LANGUAGE_OPTIONS[0];

  return (
    <div
      className={`oceania-lang-dropdown ${open ? "show" : ""}`}
      ref={containerRef}
    >
      <button
        type="button"
        className="oceania-lang-toggle"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        data-testid="button-language-toggle"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{currentOption.label}</span>
        <span className="oceania-lang-chevron" aria-hidden="true">
          {open ? (
            <ChevronUp size={12} strokeWidth={2} />
          ) : (
            <ChevronDown size={12} strokeWidth={2} />
          )}
        </span>
      </button>
      {open && (
        <div
          className="oceania-lang-menu"
          role="menu"
          aria-label={ariaLabel}
        >
          {LANGUAGE_OPTIONS.map((option) => (
            <button
              key={option.code}
              type="button"
              role="menuitem"
              className="oceania-lang-item"
              aria-current={option.code === language ? "true" : undefined}
              data-testid={`button-language-${option.code}`}
              onClick={() => {
                onSelect(option.code);
                setOpen(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Home() {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return saved === "es" ? "es" : "en";
  });



  const manuallySelectedLanguage = useRef(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    // Keep the visitor's previously selected language.
    if (savedLanguage === "en" || savedLanguage === "es") return;

    let cancelled = false;

    const detectCountry = async () => {
      try {
        const response = await fetch("https://ipwho.is/");

        if (!response.ok) return;

        const data: {
          success?: boolean;
          country_code?: string;
        } = await response.json();

        if (!data.success || !data.country_code) return;

        const spanishCountries = [
          "ES", "MX", "AR", "BO", "CL", "CO",
          "CR", "CU", "DO", "EC", "SV", "GT",
          "HN", "NI", "PA", "PY", "PE", "PR",
          "UY", "VE"
        ];

        const detectedLanguage: Language =
          spanishCountries.includes(data.country_code)
            ? "es"
            : "en";

        if (!cancelled && !manuallySelectedLanguage.current) {
          setLanguage(detectedLanguage);
          localStorage.setItem(
            LANGUAGE_STORAGE_KEY,
            detectedLanguage
          );
        }
      } catch (error) {
        console.error("Country detection failed:", error);
      }
    };

    void detectCountry();

    return () => {
      cancelled = true;
    };
  }, []);



  const [menuOpen, setMenuOpen] = useState(false);
  const [activeRoleId, setActiveRoleId] = useState(ROLES[0].id);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<TeamKey>("all");
  const [location, setLocation] = useState<LocationKey>("all");
  const [toast, setToast] = useState("");
  const [formStatus, setFormStatus] = useState<FormStatusState>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState(() =>
    typeof window !== "undefined"
      ? (window.localStorage.getItem("oceania-careers-submitted-email") ?? "")
      : "",
  );
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const roles: LocalizedRole[] = useMemo(
    () =>
      ROLES.map((role) => ({
        id: role.id,
        canonicalTitle: role.canonicalTitle,
        teamKey: role.teamKey,
        locationKey: role.locationKey,
        title: role.copy[language].title,
        team: t.search.teams[role.teamKey],
        location: t.search.locations[role.locationKey],
        schedule: t.search.schedules[role.scheduleKey],
        summary: role.copy[language].summary,
        tag: role.copy[language].tag,
      })),
    [language, t],
  );

  const activeRole = roles.find((role) => role.id === activeRoleId) ?? roles[0];
  const filteredRoles = useMemo(() => {
    const term = keyword.trim().toLowerCase();
    return roles.filter((role) => {
      const matchesTerm =
        !term ||
        `${role.title} ${role.canonicalTitle} ${role.team} ${role.location}`
          .toLowerCase()
          .includes(term);
      const matchesCategory =
        category === "all" || role.teamKey === category;
      const matchesLocation =
        location === "all" || role.locationKey === location;
      return matchesTerm && matchesCategory && matchesLocation;
    });
  }, [category, keyword, location, roles]);

  const notify: ToastSetter = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  };

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const selectRole = (role: LocalizedRole) => {
    setActiveRoleId(role.id);
    notify(t.vacancies.selectToast(role.title));
    scrollTo("apply-now");
  };

  const handleSearch = () => {
    scrollTo("open-roles");
    notify(
      filteredRoles.length
        ? t.search.searchToastSome(filteredRoles.length)
        : t.search.searchToastNone,
    );
  };

  const handleApplication = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (applicationSubmitted) {
      setFormStatus({ type: "alreadySubmittedForm" });
      return;
    }
    const form = event.currentTarget;
    const formData = new FormData(form);
    const firstName = String(formData.get("firstName") ?? "").trim().toUpperCase();
    const lastName = String(formData.get("lastName") ?? "").trim().toUpperCase();
    const middleName = String(formData.get("middleName") ?? "").trim().toUpperCase();
    const name = [firstName, middleName, lastName].filter(Boolean).join(" ");
    const email = String(formData.get("email") ?? "").trim();
    if (submittedEmail && submittedEmail === email.toLowerCase()) {
      setFormStatus({ type: "alreadySubmittedEmail" });
      return;
    }
    const resume = formData.get("resume");
    if (resume instanceof File && resume.size > MAX_RESUME_SIZE) {
      setFormStatus({ type: "resumeTooLarge" });
      return;
    }

    const hasResume = resume instanceof File && resume.size > 0;
    const resumeType =
      resume instanceof File && resume.size > 0 ? getResumeType(resume) : null;
    if (hasResume && !resumeType) {
      setFormStatus({ type: "resumeInvalidType" });
      return;
    }

    setSubmitting(true);
    setFormStatus({ type: "sending" });

    try {
      const details = Object.fromEntries(
        applicationDetailFields
          .map((field) => {
            const value =
              field === "selfEmployed"
                ? formData.get(field) === "on"
                  ? "Yes"
                  : ""
                : String(formData.get(field) ?? "").trim();
            return [field, value];
          })
          .filter(([, value]) => value),
      );
      const application: CareerApplication = {
        fullName: name,
        email,
        position: activeRole.canonicalTitle.toUpperCase(),
        phone: String(formData.get("phone") ?? "").trim(),
        note: String(formData.get("note") ?? "").trim(),
        applicationDetails: JSON.stringify(details),
        ...(hasResume && resumeType
          ? {
            resumeName: resume.name,
            resumeType,
            resumeData: await readFileAsBase64(resume),
            resumeSize: resume.size,
          }
          : {}),
      };
      await submitCareerApplication(application);
      setFormStatus({ type: "success", name });
      setApplicationSubmitted(true);
      setSubmittedEmail(email.toLowerCase());
      window.localStorage.setItem(
        "oceania-careers-submitted-email",
        email.toLowerCase(),
      );
      form.reset();
    } catch {
      setFormStatus({ type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const formStatusText = formStatus
    ? formStatus.type === "success"
      ? t.apply.status.success(formStatus.name)
      : t.apply.status[formStatus.type]
    : "";



  const handleLanguageSelect = (nextLanguage: Language) => {
    manuallySelectedLanguage.current = true;

    localStorage.setItem(
      LANGUAGE_STORAGE_KEY,
      nextLanguage
    );

    setLanguage(nextLanguage);
  };


  return (
    <div className="careers-first min-h-screen">
      <div className="cf-utility">
        <div className="cf-utility-left">
          <LanguageSelector
            language={language}
            onSelect={handleLanguageSelect}
            ariaLabel={t.utility.languageMenuAria}
          />
        </div>
        <div className="cf-utility-right">
          <span>{t.utility.tagline}</span>
          <button
            className="cf-utility-link"
            type="button"
            onClick={() => notify(t.utility.candidateAccessToast)}
          >
            {t.utility.candidateAccess}
          </button>
        </div>
      </div>

      <header className="cf-brand-row">
        <button
          className="cf-menu-button"
          type="button"
          aria-label={menuOpen ? t.header.closeNav : t.header.openNav}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={21} strokeWidth={1.25} />
          ) : (
            <Menu size={21} strokeWidth={1.25} />
          )}
        </button>
        <a
          className="cf-wordmark"
          href="#top"
          aria-label={t.header.homeAria}
        >
          <img
            src={asset("oceania-logo.png")}
            alt="Oceania Cruises"
            className="cf-logo-img"
          />
          <span className="cf-wordmark-detail">{t.header.wordmarkDetail}</span>
        </a>
      </header>

      <nav
        className={`cf-nav ${menuOpen ? "is-open" : ""}`}
        aria-label={t.header.navAria}
      >
        {t.nav.map((item) => (
          <a
            className="cf-nav-link"
            href={item.href}
            key={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <main id="top">
        <section className="cf-hero" aria-labelledby="careers-hero-title">
          <div className="cf-hero-copy cf-reveal">
            <span className="cf-eyebrow">{t.hero.eyebrow}</span>
            <h1 id="careers-hero-title">{t.hero.title}</h1>
            <p className="cf-hero-lede">{t.hero.lede}</p>
            <div className="cf-hero-actions">
              <button
                className="cf-primary"
                type="button"
                onClick={() => scrollTo("open-roles")}
              >
                {t.hero.exploreRoles} <ArrowRight size={14} />
              </button>
              <button
                className="cf-secondary"
                type="button"
                onClick={() => scrollTo("life-at-sea")}
              >
                {t.hero.meetPeople}
              </button>
            </div>
            <p className="cf-hero-note">{t.hero.note}</p>
          </div>
          <div
            className="cf-hero-image"
            role="img"
            aria-label={t.hero.imageAria}
          >
            <div className="cf-hero-stamp">
              <strong>{t.hero.openRolesCount(roles.length)}</strong>
              <span>{t.hero.stampSub}</span>
            </div>
          </div>
        </section>

        <section
          className="cf-section cf-culture"
          id="life-at-sea"
          aria-labelledby="life-title"
        >
          <div
            className="cf-culture-art"
            role="img"
            aria-label={t.culture.artAria}
          >
            <div className="cf-culture-label">
              <strong>{t.culture.labelTitle}</strong>
              <span>{t.culture.labelSub}</span>
            </div>
          </div>
          <div className="cf-culture-copy">
            <span className="cf-kicker">{t.culture.kicker}</span>
            <h2 id="life-title">{t.culture.title}</h2>
            <p>{t.culture.body}</p>
            <div className="cf-principles" id="our-values">
              {t.culture.principles.map((principle) => (
                <div className="cf-principle" key={principle.title}>
                  <strong>{principle.title}</strong>
                  <span>{principle.body}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="cf-section cf-people"
          id="shore-teams"
          aria-labelledby="people-title"
        >
          <div className="cf-section-heading">
            <div>
              <span className="cf-kicker">{t.people.kicker}</span>
              <h2 id="people-title">
                {t.people.titleLine1}
                <br />
                {t.people.titleLine2}
              </h2>
            </div>
            <p className="cf-heading-copy">{t.people.headingCopy}</p>
          </div>
          <div className="cf-people-grid">
            {t.people.cards.map((card, index) => {
              const images = [
                "destination-greece.jpg",
                "destination-japan.jpg",
                "destination-nordic.jpg",
              ];
              return (
                <article className="cf-people-card" key={images[index]}>
                  <img src={asset(images[index])} alt={card.alt} />
                  <div className="cf-people-card-content">
                    <small>{card.small}</small>
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="cf-section cf-quote" aria-label={t.quote.aria}>
          <div>
            <span className="cf-kicker">{t.quote.kicker}</span>
            <h2>
              {t.quote.titleLine1}
              <br />
              {t.quote.titleLine2}
            </h2>
          </div>
          <div>
            <span className="cf-quote-mark">“</span>
            <p className="cf-quote-text">{t.quote.text}</p>
            <p className="cf-quote-attribution">{t.quote.attribution}</p>
          </div>
        </section>

        <section className="cf-search" aria-label={t.search.sectionAria}>
          <div className="cf-search-row">
            <div className="cf-field">
              <label htmlFor="role-search">{t.search.searchLabel}</label>
              <input
                id="role-search"
                type="search"
                placeholder={t.search.searchPlaceholder}
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
              />
            </div>
            <div className="cf-field">
              <label htmlFor="team-filter">{t.search.teamLabel}</label>
              <select
                id="team-filter"
                value={category}
                onChange={(event) => setCategory(event.target.value as TeamKey)}
              >
                {teamKeys.map((teamKey) => (
                  <option key={teamKey} value={teamKey}>
                    {t.search.teams[teamKey]}
                  </option>
                ))}
              </select>
            </div>
            <div className="cf-field">
              <label htmlFor="location-filter">{t.search.locationLabel}</label>
              <select
                id="location-filter"
                value={location}
                onChange={(event) =>
                  setLocation(event.target.value as LocationKey)
                }
              >
                {locationKeys.map((locationKey) => (
                  <option key={locationKey} value={locationKey}>
                    {t.search.locations[locationKey]}
                  </option>
                ))}
              </select>
            </div>
            <button
              className="cf-filter-button"
              type="button"
              onClick={handleSearch}
            >
              <Search size={13} /> {t.search.findButton}
            </button>
          </div>
          <p className="cf-search-meta">
            {t.search.meta(filteredRoles.length, roles.length)}
          </p>
        </section>

        <section
          className="cf-section cf-vacancies"
          id="open-roles"
          aria-labelledby="open-roles-title"
        >
          <div className="cf-section-heading">
            <div>
              <span className="cf-kicker">{t.vacancies.kicker}</span>
              <h2 id="open-roles-title">{t.vacancies.title}</h2>
            </div>
            <p className="cf-heading-copy">{t.vacancies.headingCopy}</p>
          </div>
          <div className="cf-vacancy-layout">
            <div className="cf-role-list" aria-label={t.vacancies.listAria}>
              {filteredRoles.length ? (
                filteredRoles.map((role) => (
                  <button
                    className={`cf-role ${activeRoleId === role.id ? "is-selected" : ""}`}
                    type="button"
                    key={role.id}
                    onClick={() => selectRole(role)}
                    aria-pressed={activeRoleId === role.id}
                  >
                    <span>
                      <span className="cf-role-top">
                        <span>{role.tag}</span>
                        <i />
                      </span>
                      <strong className="cf-role-title">{role.title}</strong>
                      <span className="cf-role-meta">
                        <span>{role.team}</span>
                        <span>{role.location}</span>
                        <span>{role.schedule}</span>
                      </span>
                    </span>
                    <ArrowRight
                      className="cf-role-arrow"
                      size={17}
                      aria-hidden="true"
                    />
                  </button>
                ))
              ) : (
                <div className="cf-role" aria-live="polite">
                  <span>
                    <span className="cf-role-top">
                      <span>{t.vacancies.emptyKicker}</span>
                    </span>
                    <strong className="cf-role-title">
                      {t.vacancies.emptyTitle}
                    </strong>
                    <span className="cf-role-meta">
                      <span>{t.vacancies.emptySub}</span>
                    </span>
                  </span>
                  <Search
                    className="cf-role-arrow"
                    size={17}
                    aria-hidden="true"
                  />
                </div>
              )}
            </div>
            <aside className="cf-vacancy-aside">
              <BriefcaseBusiness
                size={18}
                color="#d9bd8d"
                strokeWidth={1.3}
                aria-hidden="true"
              />
              <h3>{t.vacancies.asideTitle}</h3>
              <p>{activeRole.summary}</p>
              <div className="cf-aside-rule" />
              <div className="cf-aside-stat">
                <strong>{t.vacancies.disciplinesCount}</strong>
                <span>{t.vacancies.disciplinesLabel}</span>
              </div>
              <button
                className="cf-aside-link"
                type="button"
                onClick={() => scrollTo("apply-now")}
              >
                {t.vacancies.applyToRole(activeRole.title)}{" "}
                <ArrowRight size={13} />
              </button>
            </aside>
          </div>
        </section>

        <section
          className="cf-section cf-apply"
          id="apply-now"
          aria-labelledby="apply-title"
        >
          <div className="cf-apply-copy">
            <span className="cf-kicker">{t.apply.kicker}</span>
            <h2 id="apply-title">{t.apply.title}</h2>
            <p>{t.apply.body}</p>
            {t.apply.steps.map((step) => (
              <div className="cf-apply-detail" key={step.number}>
                <span className="cf-detail-number">{step.number}</span>
                <span className="cf-detail-copy">
                  <strong>{step.title}</strong>
                  <span>{step.body}</span>
                </span>
              </div>
            ))}
          </div>
          <form className="cf-apply-form" onSubmit={handleApplication}>
            <div className="cf-application-heading">
              <div className="cf-application-logo" aria-label="Oceania Cruises">
                <img
                  src={asset("oceania-logo.png")}
                  alt="Oceania Cruises"
                  className="cf-form-logo-img"
                />
              </div>
              <span className="cf-kicker">{t.apply.formKicker}</span>
              <h3>{t.apply.formTitle}</h3>
              <div className="cf-selected-role-badge">
                <span>{t.apply.applyingFor}</span>
                <strong>{activeRole.title}</strong>
                <small>
                  ({activeRole.team} · {activeRole.location})
                </small>
              </div>
            </div>

            <fieldset
              className="cf-form-fieldset"
              disabled={submitting || applicationSubmitted}
            >
              <div className="cf-form-section">
                <h4>{t.apply.sections.personal}</h4>
                <div className="cf-form-grid">
                  <label className="cf-form-field">
                    <span>{t.apply.fields.firstName}</span>
                    <input
                      name="firstName"
                      type="text"
                      placeholder={t.apply.fields.firstNamePlaceholder}
                      className="uppercase"
                      required
                    />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.lastName}</span>
                    <input
                      name="lastName"
                      type="text"
                      placeholder={t.apply.fields.lastNamePlaceholder}
                      className="uppercase"
                      required
                    />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.middleName}</span>
                    <input
                      name="middleName"
                      type="text"
                      placeholder={t.apply.fields.middleNamePlaceholder}
                      className="uppercase"
                    />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.position}</span>
                    <select
                      name="position"
                      value={activeRole.id}
                      onChange={(event) => setActiveRoleId(event.target.value)}
                      className="uppercase"
                      required
                    >
                      {roles.map((role) => (
                        <option value={role.id} key={role.id}>
                          {role.title.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.email}</span>
                    <input
                      name="email"
                      type="email"
                      placeholder={t.apply.fields.emailPlaceholder}
                      required
                    />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.phone}</span>
                    <input
                      name="phone"
                      type="tel"
                      placeholder={t.apply.fields.phonePlaceholder}
                      required
                    />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.gender}</span>
                    <input
                      name="gender"
                      type="text"
                      placeholder={t.apply.fields.optionalPlaceholder}
                    />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.dateOfBirth}</span>
                    <input name="dateOfBirth" type="date" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.placeOfBirth}</span>
                    <input name="placeOfBirth" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.height}</span>
                    <input
                      name="height"
                      type="text"
                      placeholder={t.apply.fields.optionalPlaceholder}
                    />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.weight}</span>
                    <input
                      name="weight"
                      type="text"
                      placeholder={t.apply.fields.optionalPlaceholder}
                    />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.bodyComplexion}</span>
                    <input name="bodyComplexion" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.hairColor}</span>
                    <input name="hairColor" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.eyeColor}</span>
                    <input name="eyeColor" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.nationality}</span>
                    <input name="nationality" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.religion}</span>
                    <input name="religion" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.language}</span>
                    <input name="language" type="text" />
                  </label>
                  <label className="cf-form-field full">
                    <span>{t.apply.fields.address}</span>
                    <input name="address" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.city}</span>
                    <input name="city" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.country}</span>
                    <input name="country" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.postalCode}</span>
                    <input name="postalCode" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.homePhone}</span>
                    <input name="homePhone" type="tel" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.cellPhone}</span>
                    <input name="cellPhone" type="tel" />
                  </label>
                </div>
              </div>

              <div className="cf-form-section">
                <h4>{t.apply.sections.emergency}</h4>
                <div className="cf-form-grid">
                  <label className="cf-form-field">
                    <span>{t.apply.fields.emergencyName}</span>
                    <input name="emergencyName" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.emergencyContactNumber}</span>
                    <input name="emergencyContactNumber" type="tel" />
                  </label>
                  <label className="cf-form-field full">
                    <span>{t.apply.fields.emergencyContactAddress}</span>
                    <input name="emergencyContactAddress" type="text" />
                  </label>
                </div>
              </div>

              <div className="cf-form-section">
                <h4>{t.apply.sections.education}</h4>
                <div className="cf-form-grid">
                  <label className="cf-form-field">
                    <span>{t.apply.fields.schoolName}</span>
                    <input name="schoolName" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.schoolLocation}</span>
                    <input name="schoolLocation" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.schoolYears}</span>
                    <input
                      name="schoolYears"
                      type="text"
                      placeholder={t.apply.fields.schoolYearsPlaceholder}
                    />
                  </label>
                </div>
              </div>

              <div className="cf-form-section">
                <h4>{t.apply.sections.occupation}</h4>
                <div className="cf-form-grid">
                  <label className="cf-form-field">
                    <span>{t.apply.fields.company}</span>
                    <input name="company" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.organization}</span>
                    <input name="organization" type="text" />
                  </label>
                  <label className="cf-checkbox-row">
                    <input name="selfEmployed" type="checkbox" />
                    <span>{t.apply.fields.selfEmployed}</span>
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.employer}</span>
                    <input name="employer" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.dateEmployed}</span>
                    <input
                      name="dateEmployed"
                      type="text"
                      placeholder={t.apply.fields.dateEmployedPlaceholder}
                    />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.workPhone}</span>
                    <input name="workPhone" type="tel" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.salaryRate}</span>
                    <input name="salaryRate" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.workAddress}</span>
                    <input name="workAddress" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.workCity}</span>
                    <input name="workCity" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.province}</span>
                    <input name="province" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.workPostalCode}</span>
                    <input name="workPostalCode" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.positionHeld}</span>
                    <input name="positionHeld" type="text" />
                  </label>
                  <label className="cf-form-field full">
                    <span>{t.apply.fields.dutiesPerformed}</span>
                    <textarea name="dutiesPerformed" rows={2} />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.supervisorNameTitle}</span>
                    <input name="supervisorNameTitle" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.reasonForLeaving}</span>
                    <input name="reasonForLeaving" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.mayContactEmployer}</span>
                    <select name="mayContactEmployer" defaultValue="">
                      <option value="">{t.apply.fields.selectOption}</option>
                      <option value="Yes">{t.apply.fields.yesOption}</option>
                      <option value="No">{t.apply.fields.noOption}</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className="cf-form-section">
                <h4>{t.apply.sections.reference}</h4>
                <div className="cf-form-grid">
                  <label className="cf-form-field">
                    <span>{t.apply.fields.referenceName}</span>
                    <input name="referenceName" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.referenceTitle}</span>
                    <input name="referenceTitle" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.referenceCompany}</span>
                    <input name="referenceCompany" type="text" />
                  </label>
                  <label className="cf-form-field">
                    <span>{t.apply.fields.referencePhone}</span>
                    <input name="referencePhone" type="tel" />
                  </label>
                </div>
              </div>

              <div className="cf-form-section">
                <h4>{t.apply.sections.documents}</h4>
                <div className="cf-form-grid">
                  <label className="cf-form-field full">
                    <span>{t.apply.fields.resumeLabel}</span>
                    <input name="resume" type="file" accept=".pdf,.doc,.docx" />
                  </label>
                  <label className="cf-form-field full">
                    <span>{t.apply.fields.noteLabel}</span>
                    <textarea
                      name="note"
                      placeholder={t.apply.fields.notePlaceholder}
                      rows={3}
                    />
                  </label>
                </div>
              </div>

              <div className="cf-form-section cf-acknowledgement">
                <h4>{t.apply.sections.acknowledgement}</h4>
                <p>{t.apply.acknowledgementBody}</p>
                <label className="cf-checkbox-row">
                  <input name="acknowledgement" type="checkbox" />
                  <span>{t.apply.fields.ackCheck}</span>
                </label>
                <label className="cf-checkbox-row">
                  <input name="authorizeInvestigation" type="checkbox" />
                  <span>{t.apply.fields.authCheck}</span>
                </label>
                <label className="cf-checkbox-row">
                  <input name="truthfulness" type="checkbox" />
                  <span>{t.apply.fields.truthCheck}</span>
                </label>
              </div>

              <button
                className="cf-primary cf-submit"
                type="submit"
                disabled={submitting || applicationSubmitted}
                data-testid="button-apply"
              >
                {submitting
                  ? t.apply.submitSending
                  : applicationSubmitted
                    ? t.apply.submitDone
                    : t.apply.submitIdle}{" "}
                <ArrowRight size={14} />
              </button>
            </fieldset>
            {formStatusText && (
              <p
                className="cf-form-status"
                role="status"
                data-testid="text-application-message"
              >
                {formStatusText}
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="cf-footer">
        <div className="cf-footer-top">
          <div className="cf-footer-brand">
            <img
              src={asset("oceania-logo-white.png")}
              alt="Oceania Cruises"
              className="cf-footer-logo-img"
            />
            <small>{t.footer.brandDescription}</small>
          </div>
          {t.footer.groups.map((group) => (
            <div key={group.title}>
              <h4>{group.title}</h4>
              {group.links.map((link) => (
                <button
                  type="button"
                  key={link}
                  onClick={() => notify(t.footer.linkToast(link))}
                >
                  {link}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="cf-footer-bottom">
          <span>{t.footer.copyright}</span>
        </div>
      </footer>

      {toast && (
        <div className="cf-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
