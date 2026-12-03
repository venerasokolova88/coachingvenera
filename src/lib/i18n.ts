export type Lang = "bg" | "en";

export const LANGS: Lang[] = ["bg", "en"];
export const DEFAULT_LANG: Lang = "bg";

export function isLang(value: string | undefined): value is Lang {
  return value === "bg" || value === "en";
}

export function asLang(value: string | undefined): Lang {
  return isLang(value) ? value : DEFAULT_LANG;
}

export type ServiceId =
  | "career-start"
  | "senior-next-step"
  | "own-business"
  | "cv"
  | "linkedin"
  | "cv-linkedin-bundle"
  | "confidence"
  | "interview"
  | "salary"
  | "ai-readiness";

export const SERVICE_IDS: ServiceId[] = [
  "career-start",
  "senior-next-step",
  "own-business",
  "cv",
  "linkedin",
  "cv-linkedin-bundle",
  "confidence",
  "interview",
  "salary",
  "ai-readiness",
];

export type Service = {
  id: ServiceId;
  group: "path" | "tool";
  title: string;
  summary: string;
  includes: string[];
  format: string;
  badge?: string;
};

type PageMeta = { title: string; description: string };

export type Dict = {
  langName: string;
  locale: string;
  brandTag: string;
  siteName: string;
  nav: { home: string; about: string; services: string; courses: string; blog: string; contact: string; book: string; menu: string };
  meta: { home: PageMeta; about: PageMeta; services: PageMeta; courses: PageMeta; blog: PageMeta; contact: PageMeta };
  courses: {
    title: string;
    courseTitle: string;
    format: string;
    included: string;
    topics: string[];
    priceLabel: string;
    registration: string;
    button: string;
    emailSubject: string;
    imageAlt: string;
  };
  home: {
    eyebrow: string;
    titleA: string;
    titleHighlight: string;
    titleB: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    heroCardKicker: string;
    heroCardText: string;
    stats: { value: string; label: string }[];
    familiar: { eyebrow: string; title: string; items: string[]; closing: string };
    paths: {
      eyebrow: string;
      title: string;
      lead: string;
      cta: string;
      items: { tag: string; title: string; question: string; points: string[]; serviceId: ServiceId }[];
    };
    ai: { eyebrow: string; title: string; lead: string; items: { title: string; text: string }[] };
    services: { eyebrow: string; title: string; lead: string; cta: string };
    about: { eyebrow: string; title: string; text: string; cta: string };
    process: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
    reviews: {
      eyebrow: string;
      title: string;
      lead: string;
      items: { name: string; role: string; service: string; date: string; text: string; avatarKey: string }[];
    };
    cta: { title: string; text: string; button: string };
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    pathsTitle: string;
    pathsLead: string;
    toolsTitle: string;
    toolsLead: string;
    included: string;
    ask: string;
    pricingNote: string;
    items: Service[];
  };
  about: {
    eyebrow: string;
    greeting: string;
    bio: string[];
    countriesTitle: string;
    countries: string[];
    recruitmentCompanies: { title: string; names: string[] };
    mission: { title: string; text: string; closing: string };
    valuesTitle: string;
    values: { title: string; text: string }[];
    approachTitle: string;
    approach: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    info: {
      emailLabel: string;
      sessionsLabel: string;
      sessionsValue: string;
      languagesLabel: string;
      languagesValue: string;
    };
    discovery: { title: string; text: string; button: string };
  };
  footer: { tagline: string; rights: string; explore: string; connect: string };
  share: { button: string; copied: string };
  blog: {
    eyebrow: string;
    title: string;
    lead: string;
    empty: string;
    readMore: string;
    back: string;
    notFoundTitle: string;
    notFoundText: string;
    errorTitle: string;
    errorText: string;
    retry: string;
    authorLink: string;
  };
  authPage: { title: string; lead: string; google: string; lovable: string; error: string; back: string };
  write: {
    title: string;
    lead: string;
    newPost: string;
    signedInAs: string;
    signOut: string;
    notAuthorTitle: string;
    notAuthorText: string;
    empty: string;
    draft: string;
    published: string;
    edit: string;
    view: string;
    untitled: string;
    loading: string;
    loadError: string;
    notFound: string;
    editorNew: string;
    editorEdit: string;
    backToList: string;
    tabBg: string;
    tabEn: string;
    fieldTitle: string;
    fieldExcerpt: string;
    excerptHint: string;
    fieldBody: string;
    bodyHint: string;
    languageHint: string;
    saveDraft: string;
    publish: string;
    saveChanges: string;
    unpublish: string;
    delete: string;
    deleteTitle: string;
    deleteText: string;
    cancel: string;
    needTitle: string;
    needContent: string;
    saved: string;
    publishedToast: string;
    deletedToast: string;
    saveError: string;
  };
};

/** Placeholder contact email — replace with Venera's real address. */
export const CONTACT_EMAIL = "venerasokolova@gmail.com";

/** Venera's Calendly booking page for the free discovery call. */
export const CALENDLY_URL = "https://calendly.com/venerasokolova/discovery-call";
export const CV_COURSE_PRICE_EUR = 40;

const en: Dict = {
  langName: "English",
  locale: "en_US",
  brandTag: "Career Consulting",
  siteName: "Venera",
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    courses: "Courses",
    blog: "Blog",
    contact: "Contact",
    book: "Book a call",
    menu: "Menu",
  },
  meta: {
    blog: {
      title: "Blog — Venera | Posts and stories on IT careers",
      description: "Posts and stories from Venera on IT careers, hiring seen from the inside, and moving forward with confidence in the age of AI.",
    },
    courses: {
      title: "Courses — Venera | CV Creation for Senior Professionals",
      description: "Online CV workshop with Venera: ATS, structure, keywords and measurable achievements. €40. Contact Venera for dates and registration.",
    },
    home: {
      title: "Venera — IT Career Consulting | Navigate AI with confidence",
      description:
        "Career strategy for IT professionals: first steps into tech, senior next moves and starting your own business. CV, LinkedIn, interviews and salary negotiation.",
    },
    about: {
      title: "About Venera — International Recruitment & HR Expert",
      description:
        "Venera is an International Recruitment and Strategic HR Expert and career coach helping IT professionals gain clarity, confidence and the tools to reach their goals.",
    },
    services: {
      title: "Career Services for IT Professionals — Venera",
      description:
        "Career paths for IT starters, seniors and founders, plus CV and LinkedIn optimization, interview preparation, salary negotiation and confidence coaching.",
    },
    contact: {
      title: "Contact Venera — Book a Free Discovery Call",
      description:
        "Book a free 30-minute discovery call or send a message about your IT career, CV, LinkedIn profile or next step.",
    },
  },
  courses: {
    title: "Courses",
    courseTitle: "CV Creation for Senior Professionals",
    format: "Online workshop",
    included: "What you'll learn",
    topics: [
      "What an ATS is and how to make it work for you.",
      "Effective CV structure and formatting.",
      "Strategic use of keywords.",
      "Turning your experience into measurable results.",
      "Choosing the right template and font.",
      "Organising your experience and choosing the right CV length.",
      "What recruiters look for — insights from the other side of the table.",
      "Tailoring your CV to each position so it meets the requirements.\nDuration – 90 minutes (a little more is possible)\nGroups of up to 5 people\nOnline event\nYou receive a presentation with examples to use",
    ],
    priceLabel: "Course price",
    registration: "Email me for dates and registration.",
    button: "Enquire by email",
    emailSubject: "Registration: CV Creation for Senior Professionals",
    imageAlt: "A bright blue desk with CV pages, a laptop, colorful tulips and turquoise and coral notebooks.",
  },
  home: {
    eyebrow: "IT careers · Career strategy · Future of work",
    titleA: "Navigate your IT career with",
    titleHighlight: "confidence",
    titleB: "— not fear of AI.",
    lead: "Career strategy from someone who has seen hiring from the inside, across international markets. Whether you're taking your first step into tech, aiming for your next senior move or building your own business — we'll make your direction clear and your value impossible to overlook.",
    ctaPrimary: "Book a free discovery call",
    ctaSecondary: "Explore services",
    heroCardKicker: "Reality check",
    heroCardText:
      "AI rarely replaces people who know their value and can show it. Let's make sure you're one of them.",
    stats: [
      { value: "7+", label: "international markets" },
      { value: "Startup → Enterprise", label: "companies supported" },
      { value: "BG · EN", label: "sessions in two languages" },
    ],
    familiar: {
      eyebrow: "Sound familiar?",
      title: "The questions that keep IT professionals up at night.",
      items: [
        "“Is IT really for me — or am I just following the hype?”",
        "“I'm senior, but I don't know what my next step should be — or how to get there.”",
        "“With AI everywhere, I'm not sure my skills will still matter in five years.”",
        "“I want to build something of my own, but I don't know where to start.”",
      ],
      closing:
        "Often it's not a lack of ability. It's a lack of clarity — and a value that isn't visible enough from the outside.",
    },
    paths: {
      eyebrow: "Who I work with",
      title: "Three paths. One clear direction.",
      lead: "Support shaped around where you are right now.",
      cta: "Explore this path",
      items: [
        {
          tag: "01 · First step",
          title: "Starting in IT",
          question: "Is a career in tech right for me?",
          points: [
            "Explore roles that match your strengths",
            "Understand the market, realistic entry points and timelines",
            "Build a step-by-step plan for your first role",
          ],
          serviceId: "career-start",
        },
        {
          tag: "02 · Next level",
          title: "Senior professionals",
          question: "What's my next step — and how do I get there?",
          points: [
            "Map your options: leadership, specialist or pivot",
            "Position your experience for senior-level roles",
            "Future-proof your profile in an AI-shaped market",
          ],
          serviceId: "senior-next-step",
        },
        {
          tag: "03 · Your own way",
          title: "Starting your own business",
          question: "Can I turn my expertise into a business?",
          points: [
            "Validate your idea and your offer",
            "Plan the move from employee to founder or freelancer",
            "Build confidence, visibility and your first clients",
          ],
          serviceId: "own-business",
        },
      ],
    },
    ai: {
      eyebrow: "The AI question",
      title: "AI is changing the work. It doesn't have to change your worth.",
      lead: "I help you understand how AI and market shifts affect your role — and turn that into an advantage instead of a threat.",
      items: [
        {
          title: "Know what's changing",
          text: "A clear, honest view of how AI is reshaping roles and skills in your field.",
        },
        {
          title: "Double down on what's human",
          text: "Judgement, communication, leadership and trust — the skills machines can't fake.",
        },
        {
          title: "Make it visible",
          text: "A CV, LinkedIn profile and story that show employers exactly why they need you.",
        },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "Practical tools for your next move.",
      lead: "From a sharper CV to a stronger salary conversation — focused, one-to-one support.",
      cta: "See all services",
    },
    about: {
      eyebrow: "About",
      title: "Hey there, I am Venera.",
      text: "I've built my career as an International Recruitment and Strategic HR Expert, working across the US, UK, UAE, EU, Canada, Switzerland, Armenia and more — supporting companies of every size, from early-stage startups to enterprise-level organisations.",
      cta: "More about me",
    },
    process: {
      eyebrow: "How it works",
      title: "Simple, focused, built around you.",
      steps: [
        {
          title: "Free discovery call",
          text: "30 minutes to talk about where you are, what you want to change and whether we're a good fit.",
        },
        {
          title: "Your clear strategy",
          text: "We define your direction, your strengths and the concrete steps to get there.",
        },
        {
          title: "Action & support",
          text: "CV, LinkedIn, interviews, negotiation — we prepare you to move with confidence.",
        },
      ],
    },
    reviews: {
      eyebrow: "Client words",
      title: "What clients say after working together.",
      lead: "Real feedback from professionals who took their next step with clarity and confidence.",
      items: [
        {
          name: "Kyazim Aliev",
          role: "Quality Assurance Engineer at Wiener Games",
          service: "Career Development Coaching",
          date: "November 2026",
          text: "I'd like to recognize Venera for her outstanding work. Her attention to detail is remarkable, and she brings genuine dedication to every person she works with, always with a high level of professionalism. It's a real pleasure working with her. Thank you, Venera!",
          avatarKey: "kyazim",
        },
        {
          name: "Silvia Yudakova",
          role: "Digital Marketing & Performance Strategy | Team Leadership",
          service: "HR Consulting",
          date: "July 2026",
          text: "Venera is an absolutely amazing recruiter and career consultant. She is professional, highly insightful, and incredibly generous with her time and knowledge. She blends profound recruitment expertise with a truly supportive, human approach. If you are looking for a consultant who genuinely cares about your success and delivers real results, she's the one.",
          avatarKey: "silvia",
        },
        {
          name: "Dimitar Dimitrov",
          role: "Senior Project and Programme Manager | PSM I",
          service: "Career Development Coaching",
          date: "October 2026",
          text: "Venera is an incredible person who assists people in their journey of finding the best version of themselves. She has a rare ability to motivate in a way that's both inspiring and, sometimes, exactly what you need to hear. She reviewed my CV and showed me how to turn my experience into measurable results, and she helped me immensely in getting my perspective in order for my career search.",
          avatarKey: "dimitar",
        },
        {
          name: "Georgi Vidinski",
          role: "Senior .NET Software Developer | Software Architect | Azure & DevOps",
          service: "Career Development Coaching",
          date: "July 2026",
          text: "Working with Venera was one of the best investments I made in my career. Her expertise in career consulting is exceptional. She took the time to understand my professional background, identify my strengths, and present them in a way that reflects my values. She provided practical, personalized guidance that increased my confidence and gave me a clear direction for my career goals.",
          avatarKey: "georgi",
        },
      ],
    },
    cta: {
      title: "Don't leave your next move to chance — or to AI.",
      text: "Book a free 30-minute discovery call and let's find the step that makes the most sense for you.",
      button: "Book a free call",
    },
  },
  services: {
    eyebrow: "Services",
    title: "Support for wherever you are in your career.",
    lead: "Choose a path for deeper, longer-term guidance — or a focused service for a specific next step. Not sure? Start with a free discovery call.",
    pathsTitle: "Career paths",
    pathsLead: "In-depth guidance for the big decisions.",
    toolsTitle: "Focused services",
    toolsLead: "Targeted help for your next move.",
    included: "What's included",
    ask: "Ask about this",
    pricingNote: "Pricing depends on your goals — ask for details in your free call.",
    items: [
      {
        id: "career-start",
        group: "path",
        title: "IT Career Start",
        summary: "For people taking their first step in IT and wondering whether it's for them.",
        includes: [
          "Strengths & interests assessment",
          "Overview of IT roles and realistic entry routes",
          "Personal 90-day action plan",
        ],
        format: "Series of 1:1 sessions · online",
      },
      {
        id: "senior-next-step",
        group: "path",
        title: "Senior Next Step",
        summary: "For experienced professionals ready for their next move — and a plan to get there.",
        includes: [
          "Career direction & options mapping",
          "Positioning for senior and leadership roles",
          "AI-era skills and market review",
        ],
        format: "Series of 1:1 sessions · online",
      },
      {
        id: "own-business",
        group: "path",
        title: "From Expert to Founder",
        summary: "For professionals who want to start their own business or go independent.",
        includes: [
          "Idea and offer validation",
          "Transition plan from employment",
          "Personal brand and visibility strategy",
        ],
        format: "Series of 1:1 sessions · online",
      },
      {
        id: "cv",
        group: "tool",
        title: "CV Optimization",
        summary: "A CV that passes the screening — human and automated — and shows your real value.",
        includes: ["Recruiter-eye review", "Rewrite focused on impact and results", "ATS-friendly structure"],
        format: "Done together · online",
      },
      {
        id: "linkedin",
        group: "tool",
        title: "LinkedIn Optimization",
        summary: "A profile that recruiters find, understand and want to contact.",
        includes: [
          "Headline, About and experience rewrite",
          "Keywords for your target roles",
          "Visibility and networking tips",
        ],
        format: "Done together · online",
      },
      {
        id: "cv-linkedin-bundle",
        group: "tool",
        title: "CV + LinkedIn Bundle",
        summary: "Both, aligned into one clear, consistent professional story.",
        includes: ["Full CV optimization", "Full LinkedIn optimization", "One consistent message across both"],
        format: "Done together · online",
        badge: "Best value",
      },
      {
        id: "confidence",
        group: "tool",
        title: "Confidence & Emotional Resilience",
        summary: "For moments of doubt, burnout, rejection or big change — and the fear of being replaced.",
        includes: [
          "Understand what's holding you back",
          "Practical tools for stress and self-doubt",
          "Rebuild a grounded, confident mindset",
        ],
        format: "1:1 session · online",
      },
      {
        id: "interview",
        group: "tool",
        title: "Interview Preparation",
        summary: "Walk in prepared, calm and ready to show why you're the right person.",
        includes: [
          "Mock interview with recruiter feedback",
          "Your key stories and answers",
          "Technical & behavioural question strategy",
        ],
        format: "1:1 session · online",
      },
      {
        id: "salary",
        group: "tool",
        title: "Salary Negotiation",
        summary: "Know your market value and ask for it with confidence.",
        includes: [
          "Market and compensation benchmarking",
          "Negotiation script and strategy",
          "Role-play of the real conversation",
        ],
        format: "1:1 session · online",
      },
      {
        id: "ai-readiness",
        group: "tool",
        title: "AI-Readiness Career Check",
        summary: "An honest look at how AI affects your role — and how to stay ahead.",
        includes: ["Role and skills risk review", "Skills to develop next", "Personal future-proofing roadmap"],
        format: "1:1 session · online",
      },
    ],
  },
  about: {
    eyebrow: "About me",
    greeting: "Hey there, I am Venera.",
    bio: [
      "I've built my career as an International Recruitment and Strategic HR Expert, working across the US, UK, UAE, EU, Canada, Switzerland, Armenia and more — supporting companies of every size, from early-stage startups to enterprise-level organisations.",
      "As a coach, I help individuals gain clarity, confidence, and the tools they need to define and achieve their goals. Clients often share that after our sessions, they feel more grounded, capable, and focused.",
    ],
    countriesTitle: "Where I've worked",
    recruitmentCompanies: {
      title: "Over the years, I've recruited for companies such as",
      names: ["Salesforce", "KPMG", "HP", "Amazon", "Google", "Siemens"],
    },
    countries: [
      "United States",
      "United Kingdom",
      "UAE",
      "European Union",
      "Canada",
      "Switzerland",
      "Armenia",
      "& more",
    ],
    valuesTitle: "What clients take away",
    mission: {
      title: "My mission",
      text: "My mission is to help IT professionals build a career that reflects who they are, what matters to them and the life they want to lead. Whether you're taking your first step, seeking a new direction as an experienced specialist or preparing to start your own business, I want you to recognise your strengths and make decisions with clarity and confidence. In a world changing with AI, I believe the way forward begins not with fear, but with understanding your value and a clear plan for your next step.",
      closing: "You deserve a career shaped by your choices — not your fears.",
    },
    values: [
      { title: "Clarity", text: "Knowing what you want — and why." },
      { title: "Confidence", text: "Trusting your value and showing it." },
      { title: "Tools", text: "A concrete plan and the means to act on it." },
    ],
    approachTitle: "The recruiter's perspective, on your side.",
    approach:
      "I know how hiring decisions are made because I've been on the other side of the table. Now I use that perspective to help IT professionals navigate change — including AI — with a clear head and a strong position.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk about your next step.",
    lead: "Book a free 30-minute discovery call or send me a message — I'll get back to you personally.",
    info: {
      emailLabel: "Email",
      sessionsLabel: "Sessions",
      sessionsValue: "Online, worldwide",
      languagesLabel: "Languages",
      languagesValue: "Bulgarian & English",
    },
    discovery: {
      title: "Free discovery call",
      text: "30 minutes, no commitment. We'll look at where you are and which next step makes the most sense.",
      button: "Pick a time",
    },
  },
  footer: {
    tagline: "Career consulting for IT professionals who want to move forward with confidence.",
    rights: "All rights reserved.",
    explore: "Explore",
    connect: "Get in touch",
  },
  share: { button: "Share this page", copied: "Link copied" },
  blog: {
    eyebrow: "Blog",
    title: "Posts and stories",
    lead: "Thoughts on IT careers, hiring seen from the inside, and moving forward with confidence.",
    empty: "The first post is on its way. Check back soon.",
    readMore: "Read the post",
    back: "All posts",
    notFoundTitle: "This post isn't available",
    notFoundText: "It may have been removed, or it isn't published in this language.",
    errorTitle: "The blog didn't load",
    errorText: "Please try again in a moment.",
    retry: "Try again",
    authorLink: "For the author",
  },
  authPage: {
    title: "Author sign-in",
    lead: "This page is for Venera. Sign in to write and publish blog posts.",
    google: "Continue with Google",
    lovable: "Continue with Lovable",
    error: "Sign-in didn't work. Please try again.",
    back: "Back to the blog",
  },
  write: {
    title: "Your posts",
    lead: "Write a new post, or edit, publish and remove the ones you have.",
    newPost: "New post",
    signedInAs: "Signed in as",
    signOut: "Sign out",
    notAuthorTitle: "This account can't write posts",
    notAuthorText: `Only Venera's account (${CONTACT_EMAIL}) can write here. Sign out, then sign in with that account.`,
    empty: "No posts yet. Write your first one.",
    draft: "Draft",
    published: "Published",
    edit: "Edit",
    view: "View",
    untitled: "Untitled",
    loading: "Loading…",
    loadError: "This didn't load. Refresh the page to try again.",
    notFound: "This post doesn't exist.",
    editorNew: "New post",
    editorEdit: "Edit post",
    backToList: "Your posts",
    tabBg: "Български",
    tabEn: "English",
    fieldTitle: "Title",
    fieldExcerpt: "Short summary",
    excerptHint: "One or two sentences shown in the list of posts.",
    fieldBody: "Text",
    bodyHint: "Leave an empty line between paragraphs. Start a line with ## for a subheading.",
    languageHint: "A post shows in a language only when it has both a title and text in that language.",
    saveDraft: "Save as draft",
    publish: "Publish",
    saveChanges: "Save changes",
    unpublish: "Unpublish",
    delete: "Delete",
    deleteTitle: "Delete this post?",
    deleteText: "This can't be undone.",
    cancel: "Cancel",
    needTitle: "Add a title in at least one language.",
    needContent: "To publish, add a title and text in at least one language.",
    saved: "Saved",
    publishedToast: "Published",
    deletedToast: "Post deleted",
    saveError: "Couldn't save. Please try again.",
  },
};

const bg: Dict = {
  langName: "Български",
  locale: "bg_BG",
  brandTag: "Кариерно консултиране",
  siteName: "Кариери с Венера",
  nav: {
    home: "Начало",
    about: "За мен",
    services: "Услуги",
    courses: "Курсове",
    blog: "Блог",
    contact: "Контакт",
    book: "Запази разговор",
    menu: "Меню",
  },
  meta: {
    blog: {
      title: "Блог — Кариери с Венера | Публикации и истории за IT кариерата",
      description: "Публикации и истории от Венера за IT кариерата, подбора отвътре и как да вървиш напред с увереност в ерата на AI.",
    },
    courses: {
      title: "Курсове — Кариери с Венера | Създаване на CV за Senior специалисти",
      description: "Онлайн обучение за успешно CV: ATS, структура, ключови думи и измерими резултати. Цена: 40 евро. Пиши на Венера за дати и записване.",
    },
    home: {
      title: "Венера — Кариерно консултиране в IT | Увереност в ерата на AI",
      description:
        "Кариерна стратегия за IT професионалисти: първи стъпки в технологиите, следващ ход за senior и собствен бизнес. CV, LinkedIn, интервюта и преговори за заплата.",
    },
    about: {
      title: "За Венера — експерт по международен подбор и HR",
      description:
        "Венера е експерт по международен подбор и стратегически HR и кариерен коуч, който помага на IT професионалисти да придобият яснота, увереност и инструменти.",
    },
    services: {
      title: "Кариерни услуги за IT професионалисти — Венера",
      description:
        "Кариерни пътища за начинаещи, senior специалисти и предприемачи, оптимизация на CV и LinkedIn, подготовка за интервю, преговори за заплата и увереност.",
    },
    contact: {
      title: "Контакт с Венера — безплатен опознавателен разговор",
      description:
        "Запази безплатен 30-минутен разговор или изпрати съобщение за IT кариерата си, CV, LinkedIn профила или следващата си стъпка.",
    },
  },
  courses: {
    title: "Курсове",
    courseTitle: "Създаване на CV за Senior специалисти",
    format: "Онлайн обучение",
    included: "В обучението ще научиш",
    topics: [
      "Какво е ATS и как да стане наш приятел.",
      "Ефективно структуриране и форматиране.",
      "Стратегическо използване на ключови думи.",
      "Превръщане на опита в измерими резултати.",
      "Избиране на подходящ шаблон и шрифт.",
      "Подредба на опита и дължина на CV-то.",
      "Какво иска да открие рекрутерът — тънкости от кухнята.",
      "Как да променим CV-то си за всяка следваща позиция, така че да отговаря на критериите.\nВреметраене - 90 минути (може и малко повече)\nГрупи до 5 човека\nОнлайн събитие\nПолучавате презентация с примери за ползване",
    ],
    priceLabel: "Цена на курса",
    registration: "За записване и дати — пиши ми.",
    button: "Пиши ми за записване",
    emailSubject: "Записване: Създаване на CV за Senior специалисти",
    imageAlt: "Светло синьо бюро с автобиографии, лаптоп, цветни лалета и тюркоазен и коралов бележник.",
  },
  home: {
    eyebrow: "IT кариери · Кариерна стратегия · Бъдещето на работата",
    titleA: "Насочи IT кариерата си с",
    titleHighlight: "увереност",
    titleB: "— не със страх от AI.",
    lead: "Кариерна стратегия от човек, който познава наемането отвътре — на международни пазари. Независимо дали правиш първата си стъпка в IT, търсиш следващия си ход като senior професионалист или изграждаш собствен бизнес — ще внесем яснота в посоката ти и ще направим стойността ти видима.",
    ctaPrimary: "Запази безплатен разговор",
    ctaSecondary: "Разгледай услугите",
    heroCardKicker: "Истината е",
    heroCardText:
      "AI рядко заменя хора, които знаят стойността си и умеят да я покажат. Нека се погрижим ти да си един от тях.",
    stats: [
      { value: "7+", label: "международни пазара" },
      { value: "Стартъп → Корпорация", label: "подкрепени компании" },
      { value: "BG · EN", label: "сесии на два езика" },
    ],
    familiar: {
      eyebrow: "Звучи ли ти познато?",
      title: "Въпросите, които не дават покой на IT професионалистите.",
      items: [
        "„Наистина ли IT е за мен — или просто следвам тренда?“",
        "„Senior съм, но не знам каква да е следващата ми стъпка — нито как да стигна до нея.“",
        "„С AI навсякъде не съм сигурен дали уменията ми ще имат значение след пет години.“",
        "„Искам да изградя нещо свое, но не знам откъде да започна.“",
      ],
      closing:
        "Често не става дума за липса на умения. Става дума за липса на яснота — и стойност, която не се вижда достатъчно отвън.",
    },
    paths: {
      eyebrow: "С кого работя",
      title: "Три пътя. Една ясна посока.",
      lead: "Подкрепа, съобразена с това къде се намираш в момента.",
      cta: "Виж повече",
      items: [
        {
          tag: "01 · Първа стъпка",
          title: "Старт в IT",
          question: "Подходяща ли е кариера в технологиите за мен?",
          points: [
            "Откриваме роли, които пасват на силните ти страни",
            "Разбираш пазара, реалните входни точки и срокове",
            "Изграждаме план стъпка по стъпка до първата ти роля",
          ],
          serviceId: "career-start",
        },
        {
          tag: "02 · Следващо ниво",
          title: "Senior професионалисти",
          question: "Каква е следващата ми стъпка — и как да стигна до нея?",
          points: [
            "Очертаваме опциите: лидерство, експертиза или промяна",
            "Позиционираме опита ти за senior роли",
            "Подготвяме профила ти за пазар, променян от AI",
          ],
          serviceId: "senior-next-step",
        },
        {
          tag: "03 · Твоят път",
          title: "Собствен бизнес",
          question: "Мога ли да превърна експертизата си в бизнес?",
          points: [
            "Проверяваме идеята и предложението ти",
            "Планираме прехода от служител към предприемач или фрийлансър",
            "Изграждаме увереност, видимост и първите ти клиенти",
          ],
          serviceId: "own-business",
        },
      ],
    },
    ai: {
      eyebrow: "Въпросът за AI",
      title: "AI променя работата. Не е нужно да променя стойността ти.",
      lead: "Помагам ти да разбереш как AI и промените на пазара влияят на ролята ти — и да превърнеш това в предимство, а не в заплаха.",
      items: [
        {
          title: "Разбери какво се променя",
          text: "Ясна и честна картина как AI преобразява ролите и уменията във твоята сфера.",
        },
        {
          title: "Заложи на човешкото",
          text: "Преценка, комуникация, лидерство и доверие — умения, които машините не могат да имитират.",
        },
        {
          title: "Направи го видимо",
          text: "CV, LinkedIn профил и история, които показват точно защо работодателите имат нужда от теб.",
        },
      ],
    },
    services: {
      eyebrow: "Услуги",
      title: "Практични инструменти за следващия ти ход.",
      lead: "От по-силно CV до по-уверен разговор за заплата — фокусирана индивидуална подкрепа.",
      cta: "Виж всички услуги",
    },
    about: {
      eyebrow: "За мен",
      title: "Здравей, аз съм Венера.",
      text: "Изградих кариерата си като експерт по международен подбор и стратегически HR, работейки с пазари в САЩ, Великобритания, ОАЕ, ЕС, Канада, Швейцария, Армения и не само — подкрепяйки компании от всякакъв мащаб, от стартиращи стартъпи до големи корпоративни организации.",
      cta: "Повече за мен",
    },
    process: {
      eyebrow: "Как работим",
      title: "Просто, фокусирано и съобразено с теб.",
      steps: [
        {
          title: "Безплатен опознавателен разговор",
          text: "30 минути, в които обсъждаме къде се намираш, какво искаш да промениш и дали сме подходящи един за друг.",
        },
        {
          title: "Ясна стратегия",
          text: "Определяме посоката, силните ти страни и конкретните стъпки дотам.",
        },
        {
          title: "Действие и подкрепа",
          text: "CV, LinkedIn, интервюта, преговори — подготвяме те да действаш уверено.",
        },
      ],
    },
    reviews: {
      eyebrow: "Думи на клиенти",
      title: "Какво казват клиентите след работата ни заедно.",
      lead: "Истински отзиви от професионалисти, които направиха следващата си стъпка с яснота и увереност.",
      items: [
        {
          name: "Кязим Алиев",
          role: "Инженер по осигуряване на качеството в Wiener Games",
          service: "КАРИЕРЕН КОУЧИНГ",
          date: "Ноември 2026",
          text: "Искам да отбележа изключителната работа на Венера. Вниманието ѝ към детайла е забележително, а тя подхожда с истинска отдаденост към всеки човек, с когото работи, винаги с висок професионализъм. Истинско удоволствие е да работиш с нея. Благодаря ти, Венера!",
          avatarKey: "kyazim",
        },
        {
          name: "Силвия Юдакова",
          role: "Дигитален маркетинг и стратегия | Лидерство на екипи",
          service: "HR консултиране",
          date: "Юли 2026",
          text: "Венера е изключителен рекрутър и кариерен консултант. Професионална, проницателна и невероятно щедра с времето и знанията си. Съчетава дълбока експертиза в подбора с истински човешки и подкрепящ подход. Ако търсите консултант, на когото наистина му пука за вашия успех и който постига реални резултати — това е тя.",
          avatarKey: "silvia",
        },
        {
          name: "Димитър Димитров",
          role: "Старши проектен и програмен мениджър | PSM I",
          service: "КАРИЕРЕН КОУЧИНГ",
          date: "Октомври 2026",
          text: "Венера е невероятен човек, който помага на хората в пътя им към най-добрата им версия. Има рядката способност да мотивира по начин, който е едновременно вдъхновяващ и понякога точно това, което трябва да чуеш. Прегледа CV-то ми и ми показа как да превърна опита си в измерими резултати, и ми помогна изключително много да подредя приоритетите си в търсенето на работа.",
          avatarKey: "dimitar",
        },
        {
          name: "Георги Видински",
          role: "Старши .NET разработчик | Софтуерен архитект | Azure & DevOps",
          service: "КАРИЕРЕН КОУЧИНГ",
          date: "Юли 2026",
          text: "Работата с Венера беше една от най-добрите инвестиции в кариерата ми. Експертизата ѝ в кариерното консултиране е изключителна. Отдели време да разбере професионалния ми опит, да открие силните ми страни и да ги представи така, че да отразяват ценностите ми. Даде ми практични, персонални насоки, които повишиха увереността ми и ми дадоха ясна посока за кариерните ми цели.",
          avatarKey: "georgi",
        },
      ],
    },
    cta: {
      title: "Не оставяй следващия си ход на случайността — или на AI.",
      text: "Запази безплатен 30-минутен разговор и заедно ще намерим стъпката, която има най-много смисъл за теб.",
      button: "Запази безплатен разговор",
    },
  },
  services: {
    eyebrow: "Услуги",
    title: "Подкрепа, където и да се намираш в кариерата си.",
    lead: "Избери път за по-задълбочена и дългосрочна подкрепа — или конкретна услуга за определена стъпка. Не си сигурен? Започни с безплатен опознавателен разговор.",
    pathsTitle: "Кариерни пътища",
    pathsLead: "Задълбочена подкрепа за големите решения.",
    toolsTitle: "Конкретни услуги",
    toolsLead: "Насочена помощ за следващия ти ход.",
    included: "Какво включва",
    ask: "Попитай за услугата",
    pricingNote: "Цената зависи от целите ти — попитай в безплатния разговор.",
    items: [
      {
        id: "career-start",
        group: "path",
        title: "Старт в IT кариерата",
        summary: "За хора, които правят първата си стъпка в IT и се питат дали това е за тях.",
        includes: [
          "Анализ на силни страни и интереси",
          "Преглед на IT ролите и реалистичните входни пътища",
          "Личен 90-дневен план за действие",
        ],
        format: "Поредица индивидуални сесии · онлайн",
      },
      {
        id: "senior-next-step",
        group: "path",
        title: "Следваща стъпка за senior",
        summary: "За опитни професионалисти, готови за следващия си ход — и план как да стигнат дотам.",
        includes: [
          "Карта на посоките и възможностите",
          "Позициониране за senior и лидерски роли",
          "Преглед на уменията и пазара в ерата на AI",
        ],
        format: "Поредица индивидуални сесии · онлайн",
      },
      {
        id: "own-business",
        group: "path",
        title: "От експерт към предприемач",
        summary: "За професионалисти, които искат да стартират собствен бизнес или да работят самостоятелно.",
        includes: [
          "Проверка на идеята и предложението",
          "План за прехода от наемна работа",
          "Стратегия за личен бранд и видимост",
        ],
        format: "Поредица индивидуални сесии · онлайн",
      },
      {
        id: "cv",
        group: "tool",
        title: "Оптимизация на CV",
        summary: "CV, което минава през подбора — човешки и автоматизиран — и показва реалната ти стойност.",
        includes: [
          "Преглед през погледа на рекрутер",
          "Пренаписване с фокус върху резултати",
          "Структура, съвместима с ATS системи",
        ],
        format: "Съвместна работа · онлайн",
      },
      {
        id: "linkedin",
        group: "tool",
        title: "Оптимизация на LinkedIn",
        summary: "Профил, който рекрутерите намират, разбират и искат да потърсят.",
        includes: [
          "Ново заглавие, раздел „About“ и опит",
          "Ключови думи за целевите ти роли",
          "Насоки за видимост и networking",
        ],
        format: "Съвместна работа · онлайн",
      },
      {
        id: "cv-linkedin-bundle",
        group: "tool",
        title: "Пакет CV + LinkedIn",
        summary: "И двете, обединени в една ясна и последователна професионална история.",
        includes: [
          "Пълна оптимизация на CV",
          "Пълна оптимизация на LinkedIn",
          "Едно последователно послание навсякъде",
        ],
        format: "Съвместна работа · онлайн",
        badge: "Най-изгоден",
      },
      {
        id: "confidence",
        group: "tool",
        title: "Увереност и емоционална устойчивост",
        summary: "За моменти на съмнение, прегаряне, отказ или голяма промяна — и страха да бъдеш заменен.",
        includes: [
          "Разбираме какво те задържа",
          "Практични инструменти срещу стрес и съмнения",
          "Изграждаш стабилна и уверена нагласа",
        ],
        format: "Индивидуална сесия · онлайн",
      },
      {
        id: "interview",
        group: "tool",
        title: "Подготовка за интервю",
        summary: "Влез подготвен, спокоен и готов да покажеш защо си точният човек.",
        includes: [
          "Симулация на интервю с обратна връзка",
          "Ключовите ти истории и отговори",
          "Стратегия за технически и поведенчески въпроси",
        ],
        format: "Индивидуална сесия · онлайн",
      },
      {
        id: "salary",
        group: "tool",
        title: "Преговори за заплата",
        summary: "Знай пазарната си стойност и я поискай уверено.",
        includes: [
          "Анализ на пазара и възнагражденията",
          "Сценарий и стратегия за преговорите",
          "Репетиция на реалния разговор",
        ],
        format: "Индивидуална сесия · онлайн",
      },
      {
        id: "ai-readiness",
        group: "tool",
        title: "Кариерна проверка за ерата на AI",
        summary: "Честен поглед как AI влияе на ролята ти — и как да останеш крачка напред.",
        includes: ["Оценка на ролята и уменията", "Умения, които да развиеш", "Личен план за устойчива кариера"],
        format: "Индивидуална сесия · онлайн",
      },
    ],
  },
  about: {
    eyebrow: "За мен",
    greeting: "Здравей, аз съм Венера.",
    bio: [
      "Изградих кариерата си като експерт по международен подбор и стратегически HR, работейки с пазари в САЩ, Великобритания, ОАЕ, ЕС, Канада, Швейцария, Армения и не само — подкрепяйки компании от всякакъв мащаб, от стартиращи стартъпи до големи корпоративни организации. В сесиите си нося 12+ години опит и тънкости от кухнята.",
      "Като коуч помагам на хората да придобият яснота, увереност и инструментите, от които се нуждаят, за да определят и постигнат целите си. Клиентите често споделят, че след нашите сесии се чувстват по-уверени, по-способни и по-фокусирани.",
    ],
    countriesTitle: "Пазари, с които съм работила",
    recruitmentCompanies: {
      title: "През годините съм работила по подбор за компании като :",
      names: ["Salesforce", "KPMG", "HP", "Amazon", "Google", "Siemens"],
    },
    countries: ["САЩ", "Великобритания", "ОАЕ", "Европейски съюз", "Канада", "Швейцария", "Армения", "и други"],
    valuesTitle: "С какво си тръгват клиентите",
    mission: {
      title: "Моята мисия",
      text: "Моята мисия е да асистирам на IT професионалистите да изграждат кариера, която отразява кои са, какво е важно за тях и как искат да живеят. Независимо дали правиш първата си стъпка, търсиш нова посока като опитен специалист или се подготвяш за собствен бизнес, искам да разпознават силните си страни и да вземаш решения с яснота и увереност. В свят, който се променя с AI, вярвам, че пътят напред започва с разбиране на собствената ти стойност и умения, и ясен план за следващата стъпка.",
      closing: "Заслужаваш кариера, водена от твоите съзнателни избори  ",
    },
    values: [
      { title: "Яснота", text: "Знаеш какво искаш — и защо." },
      { title: "Увереност", text: "Вярваш в стойността си и я показваш." },
      { title: "Инструменти", text: "Конкретен план и средства да го изпълниш." },
    ],
    approachTitle: "Погледът на рекрутера — на твоя страна.",
    approach:
      "Знам как се вземат решенията за наемане, защото съм била от другата страна на масата. Днес използвам тази перспектива, за да помагам на IT професионалисти да преминават през промените — включително AI — с ясна глава и силна позиция.",
  },
  contact: {
    eyebrow: "Контакт",
    title: "Да поговорим за следващата ти стъпка.",
    lead: "Запази безплатен 30-минутен разговор или ми изпрати съобщение — ще ти отговоря лично.",
    info: {
      emailLabel: "Имейл",
      sessionsLabel: "Сесии",
      sessionsValue: "Онлайн, навсякъде по света",
      languagesLabel: "Езици",
      languagesValue: "Български и английски",
    },
    discovery: {
      title: "Безплатен опознавателен разговор",
      text: "30 минути, без ангажимент. Ще видим къде се намираш и коя следваща стъпка има най-много смисъл.",
      button: "Избери час",
    },
  },
  footer: {
    tagline: "Кариерно консултиране за IT професионалисти, които искат да вървят напред с увереност.",
    rights: "Всички права запазени.",
    explore: "Разгледай",
    connect: "Връзка",
  },
  share: { button: "Сподели страницата", copied: "Линкът е копиран" },
  blog: {
    eyebrow: "Блог",
    title: "Публикации и истории",
    lead: "Мисли за IT кариерата, подбора отвътре и как да вървиш напред с увереност.",
    empty: "Първата публикация е на път. Намини отново скоро.",
    readMore: "Прочети публикацията",
    back: "Всички публикации",
    notFoundTitle: "Тази публикация не е налична",
    notFoundText: "Възможно е да е премахната или да не е публикувана на този език.",
    errorTitle: "Блогът не се зареди",
    errorText: "Опитай отново след малко.",
    retry: "Опитай отново",
    authorLink: "За автора",
  },
  authPage: {
    title: "Вход за автора",
    lead: "Тази страница е за Венера. Влез, за да пишеш и публикуваш в блога.",
    google: "Продължи с Google",
    lovable: "Продължи с Lovable",
    error: "Входът не се получи. Опитай отново.",
    back: "Към блога",
  },
  write: {
    title: "Твоите публикации",
    lead: "Напиши нова публикация или редактирай, публикувай и премахвай наличните.",
    newPost: "Нова публикация",
    signedInAs: "Влязла си като",
    signOut: "Изход",
    notAuthorTitle: "Този профил не може да пише публикации",
    notAuthorText: `Само профилът на Венера (${CONTACT_EMAIL}) може да пише тук. Излез и влез с този профил.`,
    empty: "Все още няма публикации. Напиши първата.",
    draft: "Чернова",
    published: "Публикувана",
    edit: "Редактирай",
    view: "Виж",
    untitled: "Без заглавие",
    loading: "Зарежда се…",
    loadError: "Не се зареди. Презареди страницата, за да опиташ отново.",
    notFound: "Тази публикация не съществува.",
    editorNew: "Нова публикация",
    editorEdit: "Редактиране на публикация",
    backToList: "Твоите публикации",
    tabBg: "Български",
    tabEn: "English",
    fieldTitle: "Заглавие",
    fieldExcerpt: "Кратко резюме",
    excerptHint: "Едно-две изречения, които се виждат в списъка с публикации.",
    fieldBody: "Текст",
    bodyHint: "Остави празен ред между абзаците. Започни ред с ## за подзаглавие.",
    languageHint: "Публикацията се показва на даден език само ако има и заглавие, и текст на него.",
    saveDraft: "Запази като чернова",
    publish: "Публикувай",
    saveChanges: "Запази промените",
    unpublish: "Свали от блога",
    delete: "Изтрий",
    deleteTitle: "Да изтрия ли тази публикация?",
    deleteText: "Това не може да се върне.",
    cancel: "Отказ",
    needTitle: "Добави заглавие поне на един език.",
    needContent: "За да публикуваш, добави заглавие и текст поне на един език.",
    saved: "Запазено",
    publishedToast: "Публикувано",
    deletedToast: "Публикацията е изтрита",
    saveError: "Не се запази. Опитай отново.",
  },
};

export const dictionaries: Record<Lang, Dict> = { bg, en };

export function getDict(lang: string | undefined): Dict {
  return dictionaries[asLang(lang)];
}

type PageKey = keyof Dict["meta"];

/** Public origin, used to build absolute URLs for social shares. */
export const SITE_ORIGIN = "https://coachingvenera.com";

const PAGE_PATHS: Record<PageKey, string> = {
  home: "",
  about: "about",
  services: "services",
  courses: "courses",
  blog: "blog",
  contact: "contact",
};

/** Absolute URL of a page in the given language. */
export function pageUrl(langParam: string | undefined, page: PageKey) {
  const lang = asLang(langParam);
  const path = PAGE_PATHS[page];
  return `${SITE_ORIGIN}/${lang}${path ? `/${path}` : ""}`;
}

type HeadMeta = { title?: string; name?: string; property?: string; content?: string };
type HeadLink = { rel: string; href: string; hrefLang?: string };

/** Builds head() metadata for a page in the given language. */
export function pageHead(langParam: string | undefined, page: PageKey, imageUrl?: string) {
  const lang = asLang(langParam);
  const d = dictionaries[lang];
  const m = d.meta[page];
  const url = pageUrl(lang, page);
  const other: Lang = lang === "bg" ? "en" : "bg";
  const meta: HeadMeta[] = [
    { title: m.title },
    { name: "description", content: m.description },
    { property: "og:title", content: m.title },
    { property: "og:description", content: m.description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: d.locale },
    { property: "og:locale:alternate", content: dictionaries[other].locale },
    { property: "og:site_name", content: d.siteName },
    { property: "og:url", content: url },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: m.title },
    { name: "twitter:description", content: m.description },
  ];
  if (imageUrl) {
    const absolute = imageUrl.startsWith("http") ? imageUrl : `${SITE_ORIGIN}${imageUrl}`;
    meta.push({ property: "og:image", content: absolute }, { name: "twitter:image", content: absolute });
  }
  const links: HeadLink[] = [
    { rel: "canonical", href: url },
    { rel: "alternate", hrefLang: "bg", href: pageUrl("bg", page) },
    { rel: "alternate", hrefLang: "en", href: pageUrl("en", page) },
    { rel: "alternate", hrefLang: "x-default", href: pageUrl(DEFAULT_LANG, page) },
  ];
  return { meta, links };
}

/** Private writing-page metadata, translated and excluded from search results. */
export function authorHead(langParam: string | undefined, editor = false) {
  const d = getDict(langParam);
  const title = `${editor ? d.write.editorEdit : d.write.title} — ${d.siteName}`;
  return {
    meta: [
      { title },
      { name: "description", content: d.write.lead },
      { property: "og:title", content: title },
      { property: "og:description", content: d.write.lead },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  };
}
