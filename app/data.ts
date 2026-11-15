export const services = [
  {
    slug: "web-development", number: "01", icon: "web", name: "Web development",
    short: "A stronger first impression. A better next step.",
    description: "Thoughtfully designed websites that make your business clear, credible, and easy to contact. Built to feel right on every screen.",
    tags: ["Business websites", "Product catalogues", "Landing pages"],
    headline: "A website that works as hard as you do.",
    lead: "Your website is often the first conversation a customer has with your business. Let’s make it a good one—with clear content, considered design, and a straightforward path to enquiry.",
    includes: [
      ["Content & structure", "A clear page plan built around your customers’ questions and your business goals."],
      ["Responsive design", "Layouts, navigation, and forms designed for phones, tablets, and larger screens."],
      ["Useful functionality", "Product catalogues, search, enquiry forms, and content management where your project needs them."],
      ["Launch foundations", "Technical SEO essentials, cross-device checks, deployment, and a practical handover."],
    ],
    deliverable: "An agreed set of pages and features, a tested website, and the guidance you need to manage it.",
    fit: "Businesses launching their first website, refreshing an existing one, or bringing a product catalogue online.",
  },
  {
    slug: "full-stack-development", number: "02", icon: "stack", name: "Full-stack development",
    short: "The right tools for the way your business runs.",
    description: "Connected applications, useful dashboards, and dependable backend systems. Your everyday workflow, with less friction.",
    tags: ["Custom applications", "Admin dashboards", "APIs & integrations"],
    headline: "Less busywork. More possibility.",
    lead: "When your business needs more than a brochure website, we connect the interface, business logic, and data into one considered system.",
    includes: [
      ["Workflow discovery", "Map who uses the system, what they need to do, and which steps can be simplified."],
      ["Application interfaces", "Practical dashboards, customer portals, and administration tools with clear states and navigation."],
      ["Connected data", "Database structures, API connections, file handling, and validation aligned with the agreed scope."],
      ["Access & handover", "Role-based access, essential testing, deployment, and documentation for ongoing ownership."],
    ],
    deliverable: "A scoped application with its interface, backend, data model, and a documented handover.",
    fit: "Teams managing products, enquiries, internal processes, or customer information across disconnected tools.",
  },
  {
    slug: "seo", number: "03", icon: "search", name: "Search engine optimisation",
    short: "Help the right people find what you offer.",
    description: "A practical approach to search visibility, from technical foundations to useful content and clearer measurement.",
    tags: ["Technical SEO", "On-page SEO", "Content planning"],
    headline: "Be easier to find. And easier to choose.",
    lead: "Search starts with understanding what your customers need. We turn that understanding into a prioritised plan for your website’s content, structure, and technical health.",
    includes: [
      ["An informed starting point", "Review your site, search visibility, competitors, and the questions your audience is asking."],
      ["Technical foundations", "Prioritise crawlability, indexing, mobile usability, internal links, and performance issues."],
      ["Content with purpose", "Map search intent to useful pages, clear titles, relevant copy, and sensible content priorities."],
      ["Meaningful reporting", "Track agreed measures such as search clicks, useful visits, and enquiry actions, with next steps."],
    ],
    deliverable: "A prioritised audit and action plan, with implementation and reporting agreed in your proposal.",
    fit: "Businesses with a working website that want to improve relevant organic visibility over time.",
  },
  {
    slug: "social-media-marketing", number: "04", icon: "signal", name: "Social media marketing",
    short: "Show up with something worth saying.",
    description: "Clear messaging, considered content, and campaigns with a purpose. A consistent presence that feels like your business.",
    tags: ["Content strategy", "Creative direction", "Campaign planning"],
    headline: "A clearer voice. A more connected brand.",
    lead: "A useful social presence starts with the people you want to reach and the message you want them to remember. We shape a practical content and campaign plan around both.",
    includes: [
      ["Audience & direction", "Agree on your audience, business goals, tone of voice, and the platforms that deserve attention."],
      ["Content planning", "A manageable calendar of topics, formats, and messages with a clear approval process."],
      ["Creative & campaigns", "Coordinate copy, design, and campaign assets to create a recognisable brand presence."],
      ["Review & improve", "Report against your agreed objectives and use what we learn to shape the next month."],
    ],
    deliverable: "An agreed content plan, defined creative deliverables, and a reporting rhythm. Advertising spend is scoped separately.",
    fit: "Businesses ready to develop a more consistent, purposeful presence on their chosen social platforms.",
  },
] as const;

export const process = [
  { title: "Understand", text: "We start with your business, your audience, and the problem worth solving." },
  { title: "Make a plan", text: "A clear scope, considered direction, and agreed milestones. Everyone knows what comes next." },
  { title: "Build together", text: "Design and development with regular previews, practical feedback, and careful testing." },
  { title: "Launch & evolve", text: "A confident handover, a working launch, and a clear plan for what comes after." },
];

export const faqs = [
  ["What kind of businesses do you work with?", "We work with businesses that need a clearer online presence or more useful digital tools. Our starting experience includes solar and equipment catalogues, and we welcome projects in other sectors when the scope is a good fit."],
  ["Can you improve an existing website?", "Yes. We begin by reviewing the current website and your goals, then recommend a focused improvement plan or a rebuild when that is the better fit. We agree the scope before starting."],
  ["How much does a project cost?", "The cost depends on the pages, functionality, content, and integrations involved. Share your brief and we will prepare a written proposal with deliverables, milestones, and clearly defined costs."],
  ["How long will it take?", "We estimate the schedule after understanding the scope and your content readiness. The proposal sets out milestones, review points, and what we need from you to keep the project moving."],
  ["Can we keep working together after launch?", "Yes. Ongoing updates, website care, SEO, and content support can be agreed separately. We define what is included, how requests are handled, and the reporting rhythm."],
];
