export const siteData = {
  brand: 'BatchCode Technologies',
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.batchcodetechnologies.com',
  email: 'info@batchcodetechnologies.com',
  emails: [
    { label: 'General:', address: 'info@batchcodetechnologies.com' },
    { label: 'Sales:', address: 'sales@batchcodetechnologies.com' },
    { label: 'Support:', address: 'support@batchcodetechnologies.com' },
  ],
  location: 'Indore, Madhya Pradesh, India',
  locations: [
    { label: 'Indore', address: 'Indore, Madhya Pradesh, 453556,' },
    {
      label: 'Pune',
      address: 'Little Earth, Mamurdi, Pimpri Chinchwad, Pune 412101',
    },
  ],
  phoneNumbers: [
    {
      label: 'Phone',
      number: '9203232291',
      display: '+91 9203232291',
      numberSecond: '8010105793',
      displaySecond: '+91 8010105793',
    },
  ],
  socialLinks: {
    telegram: 'https://t.me/BatchCodeTechnologies',
    facebook: 'https://www.facebook.com/profile.php?id=61598023468916',
    instagram: 'https://www.instagram.com/batchcodetechnologies2026/',
    linkedin: '#',
  },
  // Replace this with your real WhatsApp number in international format, digits only.
  whatsappNumber: '919203232291',
  whatsappMessage:
    'Hi BatchCode Technologies, I would like to discuss a website or software project.',
  web3FormsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
    'e49c217f-8239-4a36-b3e1-ec3212d8a508',
};

export const industrySlug = (category) =>
  category
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const contactFormData = {
  formName: 'project-enquiry',
  projectTypes: [
    'Website Development',
    'E-commerce Development',
    'Landing Page Development',
    'Custom Web Application Development',
    'UI/UX & WebDesigner',
    'White-label Development',
    'App Development',
    'SaaS Software Development',
    'AI & Automation Solutions',
    'API & Backend Development',
    'Something else',
  ],
  budgets: [
    'Under ₹10,000',
    '₹10,000–₹25,000',
    '₹25,000–₹50,000',
    '₹50,000+',
    'Not sure yet',
  ],
  timelines: [
    'As soon as possible',
    'Within a month',
    'In 1–3 months',
    'I am exploring options',
  ],
};

export const services = [
  {
    number: '01',
    slug: 'website-development',
    title: 'Website Development',
    tag: 'Web engineering',
    formValue: 'Website Development',
    description:
      'A professional business website that explains what you do, builds trust and gives customers a clear way to get in touch.',
    deliverables: [
      'Responsive website structure and core pages',
      'Clear service or company messaging',
      'Enquiry paths such as forms or contact links',
      'Basic on-page SEO setup',
      'Launch-ready handover of the completed site',
    ],
    useCases: [
      'Company and service websites',
      'Professional profiles',
      'Local businesses that need a credible first presence',
    ],
    technologies: ['React.js', 'Next.js', 'JavaScript', 'HTML/CSS'],
  },
  {
    number: '02',
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    tag: 'Online stores',
    formValue: 'E-commerce Development',
    description:
      'An online storefront built around your products, so customers can browse, buy and complete checkout with confidence.',
    deliverables: [
      'Product catalogue and storefront pages',
      'Cart and checkout flow',
      'Payment gateway integration as agreed in scope',
      'Order and product content structure',
      'Responsive store experience for mobile and desktop',
    ],
    useCases: [
      'Retail brands selling online',
      'Businesses moving from catalogue-only sites to orders',
      'Product businesses that need a simpler buying path',
    ],
    technologies: ['React.js', 'Next.js', 'JavaScript'],
  },
  {
    number: '03',
    slug: 'landing-page-development',
    title: 'Landing Page Development',
    tag: 'Campaign pages',
    formValue: 'Landing Page Development',
    description:
      'A focused page for a campaign, offer or launch, designed to explain the next step and collect enquiries.',
    deliverables: [
      'Single-purpose layout and copy structure',
      'Clear call to action',
      'Lead capture or enquiry path',
      'Mobile-first responsive build',
      'Quick review and launch cycle',
    ],
    useCases: [
      'Product or service launches',
      'Paid campaign destinations',
      'Event, offer or lead-generation pages',
    ],
    technologies: ['React.js', 'Next.js', 'HTML/CSS'],
  },
  {
    number: '04',
    slug: 'custom-web-application-development',
    title: 'Custom Web Application Development',
    tag: 'Custom software',
    formValue: 'Custom Web Application Development',
    description:
      'Web-based tools, dashboards and portals that support how your team works, instead of forcing a generic template.',
    deliverables: [
      'Requirement review and practical feature scope',
      'Custom screens for the agreed workflows',
      'API or third-party integrations where needed',
      'Role-based access when the project requires it',
      'Testing, launch support and documented handover',
    ],
    useCases: [
      'Internal dashboards and admin tools',
      'Client or partner portals',
      'Operational workflows that a brochure site cannot cover',
    ],
    technologies: ['React.js', 'Next.js', 'JavaScript', 'API integrations'],
  },
  {
    number: '05',
    slug: 'ui-ux-frontend-development',
    title: 'UI/UX & Web designer',
    tag: 'Interface engineering',
    formValue: 'UI/UX & Web designer',
    description:
      'Clear, usable interfaces and frontend builds that help people understand your product and complete the next step.',
    deliverables: [
      'Interface layout and visual hierarchy',
      'Responsive frontend implementation',
      'Reusable UI patterns for key screens',
      'Accessibility-minded markup and interaction',
      'Handover of frontend structure for future updates',
    ],
    useCases: [
      'Redesigning an existing website or product UI',
      'Frontend builds from an approved design',
      'Improving clarity, usability and mobile experience',
    ],
    technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'JavaScript'],
  },
  {
    number: '06',
    slug: 'white-label-development',
    title: 'White-label Development',
    tag: 'Partner services',
    formValue: 'White-label Development',
    description:
      'Web and software development delivered behind your brand, so agencies can expand capacity without adding a full in-house team.',
    deliverables: [
      'Development under your brand and client communication style',
      'Scoped website, store or web application delivery',
      'Progress updates you can share with your clients',
      'Files and handover formatted for your process',
      'Support within the agreed project window',
    ],
    useCases: [
      'Digital agencies with overflow work',
      'Studios that need frontend or web engineering support',
      'Partners who want delivery without exposing a third-party brand',
    ],
    technologies: ['React.js', 'Next.js', 'JavaScript'],
  },
  {
    number: '07',
    slug: 'app-development',
    title: 'App Development',
    tag: 'Mobile engineering',
    formValue: 'App Development',
    description:
      'Mobile applications for Android and iOS built for smooth performance, clear navigation and everyday reliability.',
    deliverables: [
      'Cross-platform or native mobile app build',
      'Responsive screens and clear user flows',
      'Authentication, API and backend integration',
      'Push notifications and data sync as scoped',
      'App Store and Play Store release preparation',
    ],
    useCases: [
      'Customer-facing mobile apps for products and services',
      'Booking, ordering and on-the-go utility apps',
      'Mobile companions for existing web platforms',
    ],
    technologies: ['React Native', 'Flutter', 'JavaScript', 'REST APIs'],
  },
  {
    number: '08',
    slug: 'saas-software-development',
    title: 'SaaS Software Development',
    tag: 'Cloud products',
    formValue: 'SaaS Software Development',
    description:
      'Subscription-based cloud software engineered for multi-user workspaces, recurring billing and long-term product growth.',
    deliverables: [
      'Multi-tenant accounts, workspaces and role permissions',
      'Subscription plans and billing integration as scoped',
      'Core product dashboards and admin controls',
      'Scalable API and database architecture',
      'Testing, deployment setup and documented handover',
    ],
    useCases: [
      'Founders launching a SaaS MVP or commercial product',
      'Businesses turning internal workflows into subscription software',
      'Growing platforms adding billing and tenant portals',
    ],
    technologies: ['Next.js', 'React.js', 'Node.js', 'PostgreSQL'],
  },
  {
    number: '09',
    slug: 'ai-automation-solutions',
    title: 'AI & Automation Solutions',
    tag: 'Intelligent workflows',
    formValue: 'AI & Automation Solutions',
    description:
      'Practical AI assistants, chatbots and workflow automations integrated into your website or software to save manual effort.',
    deliverables: [
      'Custom AI chatbots and guided support assistants',
      'Workflow automation across forms, CRMs and tools',
      'LLM and third-party AI API integrations',
      'Prompt, safety and fallback handling for reliable output',
      'Deployment, usage monitoring and handover',
    ],
    useCases: [
      '24/7 customer enquiry and support assistants',
      'Automated lead qualification and internal operations',
      'AI-assisted search, summaries or document workflows',
    ],
    technologies: ['Next.js', 'Node.js', 'OpenAI / LLM APIs', 'Webhooks'],
  },
  {
    number: '10',
    slug: 'api-backend-development',
    title: 'API & Backend Development',
    tag: 'Systems & integrations',
    formValue: 'API & Backend Development',
    description:
      'Reliable server-side logic, databases and third-party integrations that keep your apps, stores and internal tools connected.',
    deliverables: [
      'RESTful API design and structured backend services',
      'Database modelling and secure data handling',
      'Payment, CRM, messaging and third-party integrations',
      'Authentication, validation and error handling',
      'Clear API documentation and environment handover',
    ],
    useCases: [
      'Powering web and mobile apps from a single backend',
      'Connecting existing tools, ERPs and payment systems',
      'Replacing fragile manual spreadsheets with structured APIs',
    ],
    technologies: ['Node.js', 'Express / Next.js', 'PostgreSQL', 'REST APIs'],
  },
];

export const projects = [
  {
    category: 'Retails & E-commerce',
    categoryLabel: 'Retail & E-commerce',
    industry: 'Retail & hardware services',
    kind: 'client',
    projectLabel: 'Client Project',
    title: 'Rudranshi Enterprises',
    description:
      'A hardware services website for laptop and desktop repair, CCTV cameras, and professional installation.',
    type: 'Hardware services website',
    color: 'from-sky-500/25 via-blue-500/10 to-indigo-500/20',
    initials: 'RE',
    link: 'https://www.rudranshienterprises.in/',
    image: '/assets/images/thumbnails/portfolio/rudranshi-enterprises-website.png',
    imageAlt:
      'Rudranshi Enterprises website showing its laptop and desktop repair, CCTV sales and installation services, and local business information',
    caseStudy: {
      industry: 'Retail & hardware services',
      overview:
        'A hardware services website for laptop and desktop repair, CCTV cameras, and professional installation. The project screenshot presents Rudranshi Enterprises as local tech support in Silicon City, Rau.',
      requirements: [
        'Explain laptop and desktop repair, CCTV cameras, and professional installation on one business website.',
        'Include Services, About, and Contact so visitors can move through the business without a long hunt.',
        'Offer a direct enquiry path, including WhatsApp, next to the introduction.',
      ],
      challenges: [
        'Repair, CCTV, and installation had to read as related services of one local company.',
        'The next step had to stay visible, so an enquiry was not buried below the introduction.',
      ],
      solution:
        'A service-led business website with a homepage that states the offer, navigation for Services, About, and Contact, and WhatsApp enquiry beside a path to explore services.',
      features: [
        'Homepage introducing laptop and desktop repair, CCTV cameras, and professional installation',
        'Local positioning for Silicon City, Rau',
        'Services, About, and Contact navigation',
        'WhatsApp enquiry action',
        'Explore Services path',
        'A What we do section for everyday technology support',
      ],
    },
  },
  {
    category: 'Corporate Services',
    industry: 'Corporate Services',
    kind: 'client',
    projectLabel: 'Client Project',
    title: 'Coterie Systems',
    description:
      'Coterie is one of India’s leading full-service technology, advisory and software development companies.',
    type: 'IT website',
    color: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    initials: 'CP',
    link: 'https://www.coteriesystemsopc.com/',
    image: '/assets/images/thumbnails/portfolio/coterie-portfolio-card.webp',
    imageAlt:
      'Coterie Systems corporate IT advisory and software development website preview',
  },
  {
    category: 'Real Estate',
    industry: 'Real Estate',
    kind: 'concept',
    projectLabel: 'Concept Project',
    title: 'GuruKripa Real Estate',
    description:
      'A polished real-estate website demo for exploring residential, commercial, and land opportunities in Indore.',
    type: 'Real estate website demo',
    color: 'from-emerald-500/20 via-amber-500/10 to-lime-500/20',
    initials: 'GK',
    link: 'https://realestate.batchcodetechnologies.com/',
    image:
      '/assets/images/thumbnails/portfolio/gurukripa-real-estate-demo.webp',
    imageAlt: 'GuruKripa Real Estate website demo homepage preview',
  },

  {
    category: 'Healthcare',
    industry: 'Healthcare & Clinic Management',
    kind: 'concept',
    projectLabel: 'Concept Project',
    title: 'CareIndia Clinic',
    description:
      'A clinic management workspace featuring role-based sign-in for admins, operators, receptionists, and accountants to manage daily clinic operations.',
    type: 'Clinic management web application',
    color: 'from-cyan-500/25 via-teal-500/15 to-slate-900/40',
    initials: 'CI',
    link: 'https://careindia-clinic.batchcodetechnologies.com/',
    image: '/assets/images/thumbnails/portfolio/careindia-clinic-workspace.jpg',
    imageAlt:
      'CareIndia Clinic sign-in screen with Admin, Operator, Receptionist, and Accountant role-based workspace access',
  },
  {
    category: 'Property & Hospitality',
    industry: 'PG & Hostel Management',
    kind: 'concept',
    projectLabel: 'Concept Project',
    title: 'HPM',
    description:
      'A complete PG and hostel management dashboard for handling properties, rooms and beds, residents, bookings, billing, payments, staff, and daily operations.',
    type: 'PG & hostel management platform',
    color: 'from-violet-500/25 via-indigo-500/10 to-sky-500/20',
    initials: 'HPM',
    link: 'https://pg-hostel-management.batchcodetechnologies.com/',
    image: '/assets/images/thumbnails/portfolio/hpm-hostel-management.png',
    imageAlt:
      'HPM PG and hostel management dashboard showing property operations and reporting',
  },
  {
    category: 'Fitness & Wellness',
    industry: 'Fitness & Wellness',
    kind: 'concept',
    projectLabel: 'Concept Project',
    title: 'FitGM',
    description:
      'A gym management platform for managing gym members, memberships, attendance, trainers, classes, equipment, and payments.',
    type: 'Gym management platform',
    color: 'from-lime-500/20 via-emerald-500/10 to-teal-500/20',
    initials: 'FG',
    link: 'https://gym-management-system.batchcodetechnologies.com/',
    image: '/assets/images/thumbnails/portfolio/fitgm-admin-profile.png',
    imageAlt:
      'FitGM admin profile setup card with gym management name input',
  },
  // {
  //   category: 'Food & Beverage',
  //   industry: 'Food & Beverage',
  //   kind: 'concept',
  //   projectLabel: 'Concept Project',
  //   title: 'Shree Shyam Rasoi',
  //   description:
  //     'A tiffin management platform concept for organizing meal subscriptions, deliveries, and payments.',
  //   type: 'Tiffin centre management platform',
  //   color: 'from-amber-500/25 via-orange-500/10 to-rose-500/20',
  //   initials: 'SSR',
  //   link: 'https://shree-shyam-rasoi.batchcodetechnologies.com/',
  //   image: '/assets/images/thumbnails/portfolio/shree-shyam-rasoi-setup.png',
  //   imageAlt:
  //     'Shree Shyam Rasoi tiffin management app showing its admin profile setup screen',
  // },
  {
    category: 'Finance',
    industry: 'Finance',
    kind: 'concept',
    projectLabel: 'Concept Project',
    title: 'FinEdge Finance',
    description:
      'A personal finance dashboard concept for reviewing balances, tracking income and expenses, and monitoring savings goals.',
    type: 'Personal finance app',
    color: 'from-emerald-500/25 via-cyan-500/10 to-teal-500/20',
    initials: 'FE',
    link: 'https://finedgefinance.batchcodetechnologies.com',
    image: '/assets/images/thumbnails/portfolio/finedge-finance-dashboard.png',
    imageAlt:
      'FinEdge personal finance dashboard showing balances, income, expenses, spending, and savings goals',
  },
  {
    category: 'Food & Beverage',
    industry: 'Food & Beverage',
    kind: 'concept',
    projectLabel: 'Concept Project',
    title: 'Table & Thyme',
    description:
      'A restaurant website concept for browsing seasonal dishes, exploring the dining experience, and requesting a reservation.',
    type: 'Restaurant website concept',
    color: 'from-amber-500/25 via-orange-500/10 to-rose-500/20',
    initials: 'TT',
    link: 'https://table-thymehttps.batchcodetechnologies.com/',
    image: '/assets/images/thumbnails/portfolio/table-and-thyme-restaurant.png',
    imageAlt:
      'Table & Thyme restaurant website concept featuring a menu, dining experiences, and reservation form',
  },
  {
    category: 'Travel',
    industry: 'Travel',
    kind: 'concept',
    projectLabel: 'Concept Project',
    title: 'Roamly Travel',
    description:
      'A travel website concept for discovering destinations and stays, planning itineraries, and keeping trip bookings together.',
    type: 'Travel booking website',
    color: 'from-cyan-500/25 via-sky-500/10 to-blue-500/20',
    initials: 'RT',
    link: 'https://roamly-travelhttps.www.batchcodetechnologies.com/',
    image: '/assets/images/thumbnails/portfolio/roamly-travel-website.png',
    imageAlt:
      'Roamly travel website concept featuring destination search, travel stays, trip planning, and itinerary highlights',
  },
  {
    category: 'Education',
    industry: 'Education',
    kind: 'concept',
    projectLabel: 'Concept Project',
    title: 'LearnBridge',
    description:
      'An online learning platform concept for discovering courses, browsing learning categories, and tracking course progress.',
    type: 'Online learning platform',
    color: 'from-violet-500/25 via-indigo-500/10 to-blue-500/20',
    initials: 'LB',
    link: 'https://learn-bridge.batchcodetechnologies.com/',
    image:
      '/assets/images/thumbnails/portfolio/learnbridge-learning-platform.png',
    imageAlt:
      'LearnBridge learning platform featuring course listings, learning categories, and progress-focused sections',
  },
  {
    category: 'Insurance',
    industry: 'Insurance',
    kind: 'concept',
    projectLabel: 'Concept Project',
    title: 'InsuraFlow',
    description:
      'An insurance platform concept for reviewing coverage, organizing policies, and following claim progress in one place.',
    type: 'Insurance management platform',
    color: 'from-orange-500/20 via-amber-500/10 to-red-500/20',
    initials: 'IF',
    link: 'https://insuraflow.batchcodetechnologies.com/',
    image:
      '/assets/images/thumbnails/portfolio/insuraflow-insurance-platform.png',
    imageAlt:
      'InsuraFlow insurance platform featuring coverage overview, policy options, and a claim progress tracker',
  },
  {
    category: 'Healthcare',
    industry: 'Healthcare',
    kind: 'concept',
    projectLabel: 'Concept Project',
    title: 'CarePath',
    description:
      'A patient portal concept for finding care, reviewing appointments and health records, and managing medications and care tasks.',
    type: 'Healthcare patient portal',
    color: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    initials: 'CP',
    link: 'https://carepath.batchcodetechnologies.com/',
    image: '/assets/images/thumbnails/portfolio/carepath-patient-portal.png',
    imageAlt:
      'CarePath patient portal overview showing appointments, care team, medications, health records, and care checklist',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We understand your business, users, workflows and technical requirements.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We shape the product structure and experience before engineering begins.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'We build and test your website or software across devices and workflows.',
  },
  {
    number: '04',
    title: 'Launch',
    description:
      'We deploy your solution and provide a clear, practical handover.',
  },
];

export const packages = [
  {
    name: 'Launch',
    description: 'A professional starting point for a new business.',
    price: '₹9,999',
    priceUsd: '$108',
    featured: false,
    idealFor:
      'New businesses and professionals who need a clear, credible website to get started online.',
    pages: 'Up to 5 pages',
    designCustomization: 'Clean, structured business layout',
    responsive: 'Mobile, tablet & desktop',
    seo: 'Basic on-page setup',
    formsIntegrations: 'Contact form / WhatsApp CTA',
    contentSupport: 'Client-supplied text & media placement',
    revisions: '1 revision round',
    delivery: 'Estimated after scope confirmation',
    handover: 'Live launch + access handover',
    support: 'Handover at launch (maintenance optional)',
    ctaLabel: 'Enquire about Launch',
    features: [
      'Up to 5 custom-structured website pages',
      'Mobile-responsive layout across devices',
      'Contact form and WhatsApp enquiry CTA',
      'Basic on-page SEO setup (meta tags & headings)',
      'One revision round included',
      'Launch-ready deployment & project handover',
    ],
  },
  {
    name: 'Grow',
    description: 'More room to showcase your services and grow enquiries.',
    price: '₹14,999',
    priceUsd: '$162',
    featured: true,
    idealFor:
      'Growing businesses that need more pages, stronger presentation and better enquiry capture.',
    pages: 'Up to 8 pages',
    designCustomization: 'Custom visual direction',
    responsive: 'Mobile, tablet & desktop',
    seo: 'On-page SEO + basic analytics',
    formsIntegrations: 'Lead capture form + analytics',
    contentSupport: 'Client-supplied content + layout polish',
    revisions: '2 revision rounds',
    delivery: 'Estimated after scope confirmation',
    handover: 'Live launch + access handover',
    support: '30 days post-launch scope support',
    ctaLabel: 'Enquire about Grow',
    features: [
      'Up to 8 website pages',
      'Custom visual direction for your brand',
      'Dedicated lead capture enquiry form',
      'On-page SEO plus basic analytics setup',
      'Two revision rounds included',
      '30 days post-launch support for agreed scope',
    ],
  },
  {
    name: 'Custom',
    description: 'A tailored solution for stores and unique workflows.',
    price: 'Contact for Quote',
    priceUsd: 'Contact for Quote',
    featured: false,
    idealFor:
      'Businesses that need e-commerce, custom workflows, integrations or a solution shaped around unique requirements.',
    pages: 'Defined by scope',
    designCustomization: 'Tailored UI/UX & brand system',
    responsive: 'Planned around product & user flows',
    seo: 'Tailored technical & on-page scope',
    formsIntegrations: 'Payments, APIs & third-party tools',
    contentSupport: 'Structured per project scope',
    revisions: 'Defined in agreed scope',
    delivery: 'Project-specific schedule',
    handover: 'Deployment + documented handover',
    support: 'Scoped support & maintenance plan',
    ctaLabel: 'Request a custom quote',
    features: [
      'E-commerce stores, web apps or SaaS workflows',
      'Tailored page count & responsive UX',
      'Third-party API & payment integrations',
      'Custom SEO & revision rounds per scope',
      'Project-specific timeline after discovery',
      'Dedicated scoped support & maintenance plan',
    ],
  },
];
