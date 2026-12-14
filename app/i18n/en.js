export const en = {
  locale: 'en',
  dir: 'ltr',
  meta: {
    title: 'Abdulqader Al-Shakliah | Software Developer',
    description:
      'Web, mobile, backend, and custom software development services for businesses, startups, and individuals.',
    designSystemTitle: 'Design Foundation — Abdulqader Al-Shakliah',
  },
  monogram: 'A',
  brandShort: 'Abdulqader',
  fullName: 'Abdulqader Al-Shakliah',
  role: 'Software Developer',
  navLabel: 'Main navigation',
  skipToContent: 'Skip to main content',
  homeAria: 'Go to home',
  menuOpenAria: 'Open navigation menu',
  menuCloseAria: 'Close navigation menu',
  languageSwitcherLabel: 'Language selector',
  themeToggleAria: 'Toggle color theme',
  switchToDarkAria: 'Switch to dark theme',
  switchToLightAria: 'Switch to light theme',
  nav: [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ],
  hero: {
    byline: 'Abdulqader Al-Shakliah · Software Developer',
    title: 'Web, mobile, and custom software built around the problem.',
    intro:
      'I build reliable websites, cross-platform mobile applications, structured backends, and custom business software for businesses, startups, and individuals who need dependable technical solutions.',
    primaryCta: 'Start a project',
    secondaryCta: 'Message on WhatsApp',
    availability: 'Available for local and remote projects',
    portraitSrc: '/images/cartoon-portrait-en.webp',
    portraitAlt: 'Portrait of Abdulqader Al-Shakliah',
  },
  services: {
    eyebrow: 'Services',
    title: 'Practical development across web, mobile, and systems.',
    intro:
      'Focused technical services designed to turn real operational requirements into clear, dependable software.',
    inquireLabel: 'Inquire',
    items: [
      {
        number: '01',
        title: 'Web Development',
        capabilities: ['Business websites', 'Landing pages', 'Web applications'],
        description:
          'Clear, fast, responsive websites and web applications built to communicate your business effectively and work reliably across devices.',
        inquiryTypeId: 'web',
      },
      {
        number: '02',
        title: 'Mobile App Development',
        capabilities: ['Android applications', 'Cross-platform applications'],
        description:
          'Focused mobile applications shaped around real workflows, responsive performance, and straightforward everyday use.',
        inquiryTypeId: 'mobile',
      },
      {
        number: '03',
        title: 'Backend Development',
        capabilities: [
          'API development',
          'Database design & integration',
          'Authentication',
          'Server-side functionality',
        ],
        description:
          'Structured APIs, well-modeled databases, secure authentication, and server-side architecture that keep applications dependable as they grow.',
        inquiryTypeId: 'backend',
      },
      {
        number: '04',
        title: 'Custom Software',
        capabilities: ['Business tools', 'Workflow automation', 'Custom software solutions'],
        description:
          'Purpose-built internal tools and automated workflows tailored to specific business processes that off-the-shelf software does not fit well.',
        inquiryTypeId: 'custom',
      },
      {
        number: '05',
        title: 'Website Maintenance',
        capabilities: ['Bug fixes', 'Performance improvements', 'Updates', 'Ongoing technical support'],
        description:
          'Steady care for existing websites — resolving issues cleanly, improving speed, applying updates safely, and providing reliable ongoing support.',
        inquiryTypeId: 'maintenance',
      },
    ],
  },
  work: {
    eyebrow: 'Selected Work',
    title: 'Selected projects.',
    intro: 'Four real software applications built across mobile, web, and full-stack platforms.',
    expandLabel: 'Inspect',
    closeLabel: 'Close',
    prevLabel: 'Previous screenshot',
    nextLabel: 'Next screenshot',
    screenLabel: 'Screen',
    projects: [
      {
        id: 'shumoukh-admin',
        number: '01',
        title: 'Shumoukh Admin',
        layout: 'mobile-trio',
        description:
          'A custom offline-first Arabic business management application built for a client to manage daily store operations. It provides an organized way to manage customers, track orders and deliveries, handle partial and full payments, and monitor debts across multiple currencies. All business data is stored locally, with secure app locking and encrypted backup capabilities.',
        stack: 'React Native · Expo · TypeScript · SQLite',
        screenshots: [
          {
            src: '/images/work/shumoukh-dashboard-dark.webp',
            width: 900,
            height: 1600,
            alt: 'Shumoukh Admin mobile dashboard screen in dark mode',
          },
          {
            src: '/images/work/shumoukh-dashboard-light.webp',
            width: 900,
            height: 1600,
            alt: 'Shumoukh Admin mobile dashboard screen in light mode',
          },
          {
            src: '/images/work/shumoukh-orders-dark.webp',
            width: 900,
            height: 1600,
            alt: 'Shumoukh Admin completed orders management screen',
          },
        ],
      },
      {
        id: 'timebridge',
        number: '02',
        title: 'TimeBridge',
        layout: 'landscape',
        description:
          "A client-side web application designed to simplify time zone management for individuals and globally distributed teams. It features a live world clock dashboard, multi-city time conversion, and a meeting planner that identifies suitable meeting times based on participants' working hours. It also supports Arabic and English, light and dark themes, and schedule exporting and sharing.",
        stack: 'React · TypeScript · Tailwind CSS · Vite',
        screenshots: [
          {
            src: '/images/work/timebridge-control.webp',
            width: 1600,
            height: 900,
            alt: 'TimeBridge world time control dashboard screenshot',
          },
          {
            src: '/images/work/timebridge-clocks.webp',
            width: 1600,
            height: 900,
            alt: 'TimeBridge multi-city live world clocks view screenshot',
          },
        ],
      },
      {
        id: 'receiptly',
        number: '03',
        title: 'Receiptly',
        layout: 'landscape',
        description:
          'A bilingual receipt management application built for freelancers, small businesses, and service providers to create and customize professional payment receipts. It supports Arabic and English layouts, accurate financial calculations, taxes, discounts, partial payments, and multiple currencies. It also includes live receipt previews, A4 and thermal printer formats, financial dashboards, receipt history, and data export—all stored locally in the browser.',
        stack: 'React · TypeScript · Tailwind CSS · Vite · IndexedDB · HTML5 Canvas',
        screenshots: [
          {
            src: '/images/work/receiptly-editor.webp',
            width: 1600,
            height: 900,
            alt: 'Receiptly receipt editor and live preview screenshot',
          },
          {
            src: '/images/work/receiptly-dashboard.webp',
            width: 1600,
            height: 900,
            alt: 'Receiptly financial dashboard overview screenshot',
          },
        ],
      },
      {
        id: 'sila-platform',
        number: '04',
        title: 'Sila Platform',
        layout: 'landscape',
        description:
          'An Arabic-first freelance marketplace connecting businesses and entrepreneurs with independent professionals in technology and digital marketing. The platform provides a structured environment for posting projects, receiving proposals, managing payments, and tracking work through milestones. It also includes expert portfolios, built-in messaging, dispute resolution, customer reviews, and an AI-powered assistant to support platform users.',
        stack: 'PHP · Laravel · React · Inertia.js · PostgreSQL · Supabase',
        screenshots: [
          {
            src: '/images/work/sila-home.webp',
            width: 1600,
            height: 900,
            alt: 'Sila Platform Arabic freelance marketplace home page screenshot',
          },
          {
            src: '/images/work/sila-freelancer.webp',
            width: 1600,
            height: 900,
            alt: 'Sila Platform freelancer dashboard screenshot',
          },
          {
            src: '/images/work/sila-experts.webp',
            width: 1600,
            height: 900,
            alt: 'Sila Platform explore experts directory screenshot',
          },
        ],
      },
    ],
  },
  stack: {
    eyebrow: 'Capabilities & Stack',
    title: 'Technologies and tools behind the work.',
    intro: 'The core frameworks, data layers, and systems practices I rely on to build dependable software.',
    groups: [
      {
        number: '01',
        title: 'Frontend & Mobile',
        items: ['React', 'Next.js', 'React Native', 'Expo', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
      },
      {
        number: '02',
        title: 'Backend & Data',
        items: ['PHP', 'Laravel', 'Inertia.js', 'PostgreSQL', 'Supabase', 'SQLite', 'IndexedDB', 'C#'],
      },
      {
        number: '03',
        title: 'Systems & Analysis',
        items: ['Systems Analysis & Design', 'Functional & Non-Functional Requirements', 'User Journey Mapping', 'Data Flow Modeling'],
      },
    ],
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Independent development & freelance work.',
    items: [
      {
        period: 'Early 2024 — Present',
        role: 'Freelance Web & Software Developer',
        organization: 'Self-Employed',
        summary:
          'Working independently with businesses, startups, and individuals to design and deliver practical software — from customized business websites and landing pages built with modern frameworks like React and Next.js, to interactive web applications, mobile apps, structured backends, and ongoing website maintenance.',
      },
    ],
  },
  about: {
    eyebrow: 'About',
    title: 'How I approach software.',
    caption: 'Abdulqader Al-Shakliah · Software Developer',
    downloadCv: 'Download CV (PDF)',
    statement:
      'Effective software starts before any code is written — by listening closely, clarifying the real problem, and choosing the simplest technical path that solves it well.',
    body:
      'My focus is on building practical, understandable systems that hold up after launch. Rather than adding complexity for its own sake, I work through requirements methodically, solve technical problems directly, keep codebases structured for future maintenance, and refine the work steadily as real needs evolve.',
    principles: [
      {
        title: 'Requirements first',
        detail: 'Clarify goals, edge cases, and constraints before committing to implementation.',
      },
      {
        title: 'Practical solutions',
        detail: 'Choose reliable, fitting technology aimed at real business outcomes.',
      },
      {
        title: 'Maintainable structure',
        detail: 'Write clean, organized software that remains straightforward to extend and support.',
      },
      {
        title: 'Continuous improvement',
        detail: 'Treat testing, refinement, and post-delivery iteration as part of the craft.',
      },
    ],
  },
  process: {
    eyebrow: 'Working Process',
    title: 'A clear path from idea to delivery.',
    intro: 'Five structured stages so scope, progress, and expectations stay transparent throughout the project.',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        summary: "Understand the client's needs.",
        detail: 'Review goals, users, workflows, and constraints to establish a shared understanding of the problem.',
      },
      {
        number: '02',
        title: 'Planning',
        summary: 'Define the solution and technical approach.',
        detail: 'Map the scope, architecture, and practical deliverables before development begins.',
      },
      {
        number: '03',
        title: 'Development',
        summary: 'Build the solution.',
        detail: 'Implement the interface, backend, and core logic with clean, maintainable structure.',
      },
      {
        number: '04',
        title: 'Testing',
        summary: 'Verify functionality and resolve issues.',
        detail: 'Check behavior across devices and edge cases, refine performance, and resolve defects.',
      },
      {
        number: '05',
        title: 'Delivery',
        summary: 'Deliver the completed work and provide guidance.',
        detail: 'Hand over the finished software cleanly with clear guidance for running and maintaining it.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's discuss your project.",
    intro:
      'Share a brief outline of what you need — whether a new website, mobile application, backend system, custom tool, or ongoing site maintenance.',
    directLabel: 'Direct contact',
    emailLabel: 'Email',
    whatsappLabel: 'WhatsApp',
    whatsappCta: 'Message on WhatsApp',
    whatsappPrefill: 'Hello Abdulqader, I would like to discuss a software development project.',
    formTitle: 'Project inquiry',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailFieldLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    typeLabel: 'Project type',
    typePlaceholder: 'Choose a project type',
    types: [
      { id: 'web', label: 'Website' },
      { id: 'mobile', label: 'Mobile application' },
      { id: 'backend', label: 'Backend or API' },
      { id: 'custom', label: 'Custom software' },
      { id: 'maintenance', label: 'Website maintenance' },
    ],
    descriptionLabel: 'Project description',
    descriptionPlaceholder: 'Describe what you want to build, improve, or maintain...',
    submitLabel: 'Submit',
    preparedNote:
      'Your email draft has been prepared. If your email app did not open automatically, use the direct link below:',
    openDraftLink: 'Open prepared email draft',
    validation: {
      nameRequired: 'Please enter your name.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      typeRequired: 'Please choose a project type.',
      messageRequired: 'Please provide a brief description of your project.',
    },
    emailTemplate: {
      subjectPrefix: 'inquiry',
      nameHeading: 'Name',
      emailHeading: 'Email',
      typeHeading: 'Project type',
      descriptionHeading: 'Project description',
    },
  },
  footer: {
    roleLine: 'Web, mobile, backend, and custom software development.',
    navHeading: 'Navigation',
    contactHeading: 'Contact',
    downloadCv: 'Download CV',
    copyright: '© 2026 Abdulqader Al-Shakliah. All rights reserved.',
  },
};
