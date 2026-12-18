// Everything visitors read lives in this file. Edit here, nothing else needs to change.
//
// Values that contain YOUR_ are placeholders. `npm run build` prints a warning
// until they are replaced, and links that still contain YOUR_ are hidden on the page.

export const site = {
  name: "Manav Kumar",
  role: "Freelance full-stack developer",
  url: "https://manavkumar.dev",
  location: "Jaipur, Rajasthan, India",
  // One plain-English description, reused for search engines, AI assistants and llms-full.txt.
  summary:
    "Freelance full-stack developer in India, independent since March 2025. Builds web applications, dashboards, back-end systems and AI features with React, Next.js and Node.js, and tests them before they ship. Previously built internal systems used across 74+ offices at Freecharge (Axis Bank). Creator of Cascade, an open-source download manager for macOS.",
  email: "reachformanav@gmail.com",
  // The number is split so it never appears as one string in the page, the source or the
  // JavaScript. Visitors click "Show number to call", then tap it to dial.
  phone: { country: "+91", parts: ["99833", "23355"] },
  github: "https://github.com/syncxy",
  linkedin: "https://www.linkedin.com/in/imanavk",
  // Stable links that redirect to your Google Drive resumes. The Drive links
  // live in public/_redirects, so updating a resume never needs a code change.
  resume: {
    sde: "/resume",
    qa: "/resume/qa",
  },
  // EmailJS credentials for the contact form. The public key is meant to be
  // used in the browser. Template fields: name, email, subject, message.
  emailjs: {
    serviceId: "service_b9vtrqz",
    templateId: "template_fgq7bug",
    publicKey: "-tsBCtcJJu_HBp50l",
  },
}

export const nav = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "background", label: "Background" },
  { id: "faq", label: "FAQ" },
]

// Each line is split into parts. On wide screens a line is one edge-to-edge row;
// on phones every part becomes its own edge-to-edge row, so the type stays huge.
export const hero = {
  lines: [
    ["Full-stack", "developer."],
    ["I test what", "I build."],
  ],
  lede: "I'm Manav Kumar, an independent full-stack developer. I build web apps, dashboards and back-end systems with React, Next.js and Node.js, and test them before they reach you. Before going independent, I built internal tools used across 74+ Freecharge offices.",
}

// The report in the hero. `open: true` renders a status of "open" instead of "pass".
export const checks = [
  {
    what: "Builds complete products",
    detail: "React, Next.js, Node.js, SQL and MongoDB",
  },
  {
    what: "Ships real systems",
    detail: "An operations panel used across 74+ offices, plus open-source Cascade",
  },
  {
    what: "Makes slow things fast",
    detail: "40% system performance gain, 30% faster page loads",
  },
  {
    what: "Tests what it builds",
    detail: "Selenium, REST Assured, Postman and Jenkins",
  },
  {
    what: "Open for new projects",
    detail: "Web apps, dashboards, APIs and tools",
    open: true,
  },
]

// To add a project, add one block anywhere in this list. Order = priority: the first
// `initial` rows are always visible, the rest sit behind "Show more", so the list can
// grow to dozens of projects without making the page long.
// Optional per project: href (live site) and repo (code). A link shows when it is set.
export const work = {
  initial: 4,
  items: [
    {
      name: "Cascade",
      context: "Open source, macOS",
      summary:
        "A free download manager for macOS in the spirit of Internet Download Manager. It splits each download across up to 16 parallel connections for faster transfers.",
      tags: ["Open source", "macOS", "Parallel downloads"],
      repo: "https://github.com/syncxy/YOUR_CASCADE_REPO",
    },
    {
      name: "HQ",
      context: "Independent project, private",
      summary:
        "A central license and remote-control server. Every client app, website or extension calls it on startup to learn whether to run, show maintenance, block access or display a custom message, so I can change any app's state instantly with zero redeployment. The control API, an admin dashboard for app states and a Studio workspace for tracking projects live in one backend service.",
      tags: ["Node.js", "Express.js", "MongoDB"],
    },
    {
      name: "Operations Panel",
      context: "Freecharge, production",
      summary:
        "Admin dashboard for customer support teams across 74+ offices in India, with one view of customer data, leads and payments.",
      tags: ["Next.js", "React", "Node.js", "AWS", "SQL"],
    },
    {
      name: "HR Management System",
      context: "Freecharge, production",
      summary:
        "Internal tool that runs employee onboarding, performance reviews and leave management.",
      tags: ["Next.js", "React", "Redux", "Express", "MongoDB", "SQL"],
    },
    {
      name: "HostelBay",
      context: "Full-stack product",
      summary:
        "Students search, filter, book and review hostels near their university.",
      tags: ["React", "Node.js", "Express", "MongoDB"],
    },
    {
      name: "Task Management API",
      context: "Back end",
      summary:
        "REST API with JWT authentication, task CRUD and team collaboration.",
      tags: ["Node.js", "Express", "MongoDB", "JWT"],
    },
    {
      name: "Hi-tech Service",
      context: "Client site",
      summary:
        "Website for an electronics repair business, covering services, expertise and ways to get support.",
      tags: ["React", "CSS3", "API integration"],
    },
    {
      name: "Weather App",
      context: "Front end",
      summary:
        "Live conditions and forecasts for any location from a third-party weather API.",
      tags: ["React", "CSS3", "API integration"],
    },
    {
      name: "Mandy",
      context: "Chat assistant",
      summary:
        "A chat assistant I built into my previous portfolio. It answered questions about my projects, experience, skills and how to reach me. Rule-based, with no external AI service.",
      tags: ["React", "Framer Motion", "Conversational UI"],
    },
  ],
}

export const experience = [
  {
    period: "March 2025 to present",
    role: "Independent full-stack developer",
    org: "Freelance",
    points: [
      "Build web apps, dashboards and back-end systems for clients, from first brief to deployment.",
      "Independent projects include HQ, a license and remote-control server, and Cascade, an open-source download manager for macOS.",
    ],
  },
  {
    period: "2024 to March 2025",
    role: "Full-stack software developer",
    org: "Freecharge Payment Technologies (Axis Bank)",
    points: [
      "Built and maintained the HR management system and internal operations panels with React.js, Next.js, Express.js, MongoDB and SQL.",
      "Improved system performance by 40% through database indexing, API optimization and better state management.",
    ],
  },
  {
    period: "2024",
    role: "Software engineer",
    org: "Compitcom",
    points: [
      "Built responsive React.js applications and REST APIs with cross-functional teams, delivered on scope and on time.",
      "Cut page load time by 30% through performance tuning and asset restructuring.",
    ],
  },
  {
    period: "2020 to 2024",
    role: "Freelance full-stack developer",
    org: "Independent, alongside my degree",
    points: [
      "Delivered client dashboards, websites and APIs with React.js, Node.js and AWS, owning each project from requirements to deployment.",
    ],
  },
]

export const education = [
  {
    period: "2020 to 2024",
    role: "B.Tech, Computer Science (AI and Data Science)",
    org: "Poornima Institute of Engineering & Technology",
    points: [
      "Specialized in software engineering, algorithms, AI fundamentals and full-stack development.",
      "Graduated with honors.",
    ],
  },
]

export const skills = [
  {
    group: "Front end",
    items: [
      "React.js",
      "Next.js",
      "Redux",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS and SCSS",
      "Tailwind CSS",
    ],
  },
  {
    group: "Back end and data",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "JWT authentication",
      "MongoDB",
      "SQL and MySQL",
    ],
  },
  {
    group: "AI and data",
    items: [
      "AI and Data Science (B.Tech specialization)",
      "AI fundamentals",
      "Conversational assistants",
    ],
  },
  {
    group: "Tooling and cloud",
    items: [
      "Git and GitHub",
      "AWS",
      "Docker",
      "CI/CD",
      "Vite",
      "Webpack",
      "Python, C and C++, PHP",
    ],
  },
  {
    group: "Testing",
    items: [
      "Jest",
      "Java",
      "Selenium",
      "TestNG",
      "JUnit",
      "REST Assured",
      "Postman",
      "Jenkins",
    ],
  },
]

export const freelance = {
  lede: "From a single fix to a full product. Tell me what you need and I'll tell you honestly whether I'm the right person for it.",
  offers: [
    {
      title: "Websites and web apps",
      text: "Responsive React or Next.js front ends with a Node.js back end, built end to end.",
    },
    {
      title: "Dashboards and internal tools",
      text: "Admin panels, reporting and workflow tools, the kind of system I built for 74+ offices at Freecharge.",
    },
    {
      title: "APIs and back-end systems",
      text: "REST APIs, authentication, MongoDB or SQL schemas, and control servers like HQ.",
    },
    {
      title: "AI features and assistants",
      text: "Chat assistants and AI-powered features inside your product, backed by my B.Tech specialization in AI and Data Science.",
    },
    {
      title: "Performance fixes",
      text: "Find the slow query, the heavy bundle or the needless re-render, fix it, and measure the difference.",
    },
    {
      title: "Testing included",
      text: "Every build ships with tests. I can also add Selenium, REST Assured or Postman suites to a product you already run.",
    },
  ],
  steps: [
    {
      title: "Brief",
      text: "You describe the problem. I ask questions until the scope is clear.",
    },
    {
      title: "Plan",
      text: "You get a written scope, timeline and price before any code is written.",
    },
    {
      title: "Build",
      text: "Working versions you can click through while I build.",
    },
    {
      title: "Test and hand over",
      text: "Automated checks, deployment, and a walkthrough so you can run it without me.",
    },
  ],
}

export const contact = {
  lede: "Tell me what you want built. You'll get a reply from me directly, with questions or a first plan.",
  reassurance: "No sales team and no obligation. A few sentences is enough.",
}

export const footer = {
  nav: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Background", href: "#background" },
    { label: "Contact", href: "#contact" },
  ],
  wordmark: "manav",
  tagline: "Freelance full-stack developer for web apps, dashboards & APIs.",
}

// Shown on the page, and published as FAQPage data for search engines and AI assistants.
export const faq = {
  initial: 6,
  items: [
    {
      q: "What do you build as a freelancer?",
      a: "Websites and web apps, dashboards and internal tools, APIs and back-end systems, AI features and chat assistants, and performance fixes for products that are slow. Every build ships with tests.",
    },
    {
      q: "How does a project work, from first message to launch?",
      a: "You send a short brief and I ask questions until the scope is clear. You get a written scope, timeline and price before any code is written. I build in working versions you can click through, then test, deploy and walk you through it so you can run it without me.",
    },
    {
      q: "How much does a project cost?",
      a: "Every project is different, so I quote in writing after a short brief, before any code is written. You know the scope, timeline and price up front.",
    },
    {
      q: "Do you test your work?",
      a: "Yes. Every build ships with tests. I can also add Selenium, REST Assured or Postman suites to a product you already run, so regressions show up before your users see them.",
    },
    {
      q: "Can you make a slow website or app faster?",
      a: "Yes. I improved system performance by 40% at Freecharge through database indexing, API optimization and better state management, and cut page load time by 30% at Compitcom. I find the cause first, fix it, then measure the difference.",
    },
    {
      q: "Can you build AI features or chat assistants?",
      a: "Yes. My B.Tech specialization is AI and Data Science, and I have built conversational assistants, including one for my own portfolio. Tell me the use case and I'll tell you honestly whether it's a good fit.",
    },
    {
      q: "What technologies do you use?",
      a: "React, Next.js, Redux, TypeScript, Node.js, Express, MongoDB and SQL for building. AWS, Docker and CI/CD for shipping. Selenium, REST Assured, Postman, Jest and Jenkins for testing.",
    },
    {
      q: "Who have you built for?",
      a: "Internal tools used across 74+ Freecharge (Axis Bank) offices in India, client dashboards, websites and APIs since 2020, and my own products: Cascade, an open-source download manager for macOS, and HQ, a license and remote-control server.",
    },
    {
      q: "Where are you based, and are you available?",
      a: "I'm in Jaipur, India (IST, UTC+5:30) and work remotely with clients over email and calls. I'm taking on new freelance projects: send a short brief and you'll get a reply from me directly.",
    },
  ],
}
