export const siteData = {
  brand: "BatchCode Technologies",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://batchcodetechnologies.com",
  email: "info@batchcodetechnologies.com",
  socialLinks: {
    facebook: "#",
    instagram: "#",
    telegram: "#",
    linkedin: "#",
  },
  // Replace this with your real WhatsApp number in international format, digits only.
  whatsappNumber: "919165360293",
  whatsappMessage:
    "Hi BatchCode Technologies, I would like to discuss a website or software project.",
  web3FormsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
    "e49c217f-8239-4a36-b3e1-ec3212d8a508",
};

export const industrySlug = (category) =>
  category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const contactFormData = {
  formName: "project-enquiry",
  projectTypes: [
    "Business website",
    "E-commerce store",
    "Web application",
    "Landing page",
    "Something else",
  ],
  budgets: [
    "Under ₹10,000",
    "₹10,000–₹25,000",
    "₹25,000–₹50,000",
    "₹50,000+",
    "Not sure yet",
  ],
  timelines: [
    "As soon as possible",
    "Within a month",
    "In 1–3 months",
    "I am exploring options",
  ],
};

export const services = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Build trust and generate enquiries with a fast, accessible website designed around your business.",
    tag: "Web engineering",
  },
  {
    number: "02",
    title: "Landing Pages",
    description:
      "Conversion-focused landing pages for campaigns, product launches and lead generation.",
    tag: "Digital growth",
  },
  {
    number: "03",
    title: "E-commerce Stores",
    description:
      "Sell online with a secure, streamlined storefront built around your products and customers.",
    tag: "E-commerce",
  },
  {
    number: "04",
    title: "Web Applications",
    description:
      "Custom dashboards, portals and integrations that simplify operations and support your workflows.",
    tag: "Custom software",
  },
  {
    number: "05",
    title: "Mobile & Web Apps",
    description:
      "Build custom Android, iOS, and web apps, from customer-facing products to industry-specific dashboards and business tools.",
    tag: "App development",
  },
  {
    number: "06",
    title: "SaaS Products",
    description:
      "Design and build subscription-based software products, from a focused MVP to a scalable platform.",
    tag: "SaaS development",
  },

  {
    number: "07",
    title: "White-label Development",
    description:
      "Expand your delivery capacity with web and software development provided behind your brand.",
    tag: "Partner services",
  },
];

export const projects = [
  {
    category: "Retails & E-commerce",
    title: "Rudranshi Enterprises",
    description:
      "A hardware services website for laptop and desktop repair, CCTV cameras, and professional installation.",
    type: "Hardware services website",
    color: "from-sky-500/25 via-blue-500/10 to-indigo-500/20",
    initials: "RE",
    image: "/assets/images/thumbnails/portfolio/rudranshi-portfolio-card.webp",
    imageAlt: "Rudranshi Enterprises portfolio card",
  },
  {
    category: "Corporate Services",
    title: "Coterie Systems",
    description: "Coterie is one of India’s leading full-service technology, advisory and software development companies. ",
    type: "IT website",
    color: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
    initials: "CP",
    link: "https://www.coteriesystemsopc.com/",
    image: "/assets/images/thumbnails/portfolio/coterie-portfolio-card.webp",
    imageAlt: "Coterie Systems portfolio card",
  },
  {
    category: "Real Estate",
    title: "UrbanNest Realty",
    description: "A property browsing experience built for clarity.",
    type: "Real estate website",
    color: "from-violet-500/20 via-fuchsia-500/10 to-pink-500/20",
    initials: "UN",
  },
  {
    category: "Finance",
    title: "FinEdge Finance",
    description:
      "A clear dashboard for tracking accounts, payments, and financial goals.",
    type: "Personal finance app",
    color: "from-emerald-500/25 via-cyan-500/10 to-teal-500/20",
    initials: "FE",
  },
  {
    category: "Food & Beverage",
    title: "Table & Thyme",
    description:
      "A restaurant experience for exploring menus, booking tables, and ordering takeaway.",
    type: "Restaurant ordering app",
    color: "from-amber-500/25 via-orange-500/10 to-rose-500/20",
    initials: "TT",
  },
  {
    category: "Travel",
    title: "Roamly Travel",
    description:
      "A trip-planning app for discovering destinations, building itineraries, and managing bookings.",
    type: "Travel booking app",
    color: "from-cyan-500/25 via-sky-500/10 to-blue-500/20",
    initials: "RT",
  },
  {
    category: "Education",
    title: "LearnBridge",
    description:
      "A learning platform for exploring courses, accessing lessons, and tracking student progress.",
    type: "Online learning platform",
    color: "from-violet-500/25 via-indigo-500/10 to-blue-500/20",
    initials: "LB",
  },
  {
    category: "Fitness & Wellness",
    title: "PulseFit",
    description:
      "A wellness app for planning workouts, tracking progress, and building healthy routines.",
    type: "Fitness app",
    color: "from-lime-500/20 via-emerald-500/10 to-teal-500/20",
    initials: "PF",
  },
  {
    category: "Insurance",
    title: "InsuraFlow",
    description:
      "A digital insurance platform for managing policies, comparing coverage, and tracking claims.",
    type: "Insurance management platform",
    color: "from-orange-500/20 via-amber-500/10 to-red-500/20",
    initials: "IF",
  },
  {
    category: "Healthcare",
    title: "CarePath",
    description:
      "A patient-first healthcare platform for finding care, booking appointments, and managing health records.",
    type: "Healthcare platform",
    color: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
    initials: "CP",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "We understand your business, users, workflows and technical requirements.",
  },
  {
    number: "02",
    title: "Design",
    description: "We shape the product structure and experience before engineering begins.",
  },
  {
    number: "03",
    title: "Build",
    description: "We build and test your website or software across devices and workflows.",
  },
  {
    number: "04",
    title: "Launch",
    description: "We deploy your solution and provide a clear, practical handover.",
  },
];

export const packages = [
  {
    name: "Launch",
    description: "A professional starting point for a new business.",
    price: "₹7,999",
    priceUsd: "$95",
    featured: false,
    idealFor: "New businesses and professionals who need a clear, credible website to get started online.",
    pages: "Up to 5 website pages",
    responsive: "Mobile-responsive layout across common devices",
    seo: "Basic on-page SEO setup (titles, meta descriptions, heading structure)",
    revisions: "One revision round included",
    delivery: "Delivery estimate shared after we confirm project scope",
    support: "Project handover at launch. Ongoing maintenance available separately if needed.",
    ctaLabel: "Enquire about Launch",
    features: [
      "Up to 5 website pages",
      "Mobile responsive layout",
      "Contact / WhatsApp CTA",
      "Basic on-page SEO setup",
      "One revision round",
      "Project handover at launch",
    ],
  },
  {
    name: "Grow",
    description: "More room to showcase your services and grow enquiries.",
    price: "₹12,999",
    priceUsd: "$155",
    featured: true,
    idealFor: "Growing businesses that need more pages, stronger presentation and better enquiry capture.",
    pages: "Up to 8 website pages",
    responsive: "Mobile-responsive layout across common devices",
    seo: "Basic on-page SEO setup plus basic analytics setup",
    revisions: "Two revision rounds included",
    delivery: "Delivery estimate shared after we confirm project scope",
    support: "30 days post-launch support for agreed package scope",
    ctaLabel: "Enquire about Grow",
    features: [
      "Up to 8 website pages",
      "Custom visual direction",
      "Lead capture form",
      "Basic analytics setup",
      "Two revision rounds",
      "30 days post-launch support",
    ],
  },
  {
    name: "Custom",
    description: "A tailored solution for stores and unique workflows.",
    price: "Contact for Quote",
    priceUsd: "Contact for Quote",
    featured: false,
    idealFor: "Businesses that need e-commerce, custom workflows, integrations or a solution shaped around unique requirements.",
    pages: "Page count defined with your project scope",
    responsive: "Responsive design planned around your product and users",
    seo: "SEO approach defined with your project scope",
    revisions: "Revision rounds defined in the agreed project scope",
    delivery: "Project-specific timeline confirmed after discovery",
    support: "Scoped support plan agreed before work begins",
    ctaLabel: "Request a custom quote",
    features: [
      "E-commerce / web application",
      "Custom functionality",
      "Third-party integrations",
      "Project-specific timeline",
      "Scoped support plan",
    ],
  },
];
