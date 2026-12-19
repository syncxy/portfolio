// Everything visitors read lives in this file. Edit here, nothing else needs to change.
// Facts below come from the resume. If the resume changes, change them here.
//
// Values that contain YOUR_ are placeholders. `npm run build` prints a warning
// until they are replaced, and links that still contain YOUR_ are hidden on the page.

export const site = {
  name: "Manav Kumar",
  role: "Freelance full-stack and AI integration developer",
  url: "https://manavkumar.dev",
  location: "Bangalore, India",
  address: { locality: "Bangalore", region: "Karnataka", country: "IN" },
  // Countries he has delivered for, used in structured data.
  clients: ["United States", "United Kingdom", "Canada"],
  // One plain-English description, reused for search engines, AI assistants and llms-full.txt.
  summary:
    "Freelance full-stack and AI integration developer in Bangalore, India, independent since March 2025 and working remotely with clients in the US, UK and Canada. Builds cloud-native web applications with React, Node.js and AWS, and integrates LLM APIs (OpenAI, Claude, Gemini) into real products: RAG chatbots, conversational UIs and prompt-engineered workflows. Previously built operational systems at Freecharge used across 74+ branches, and created Cascade, an open-source download manager for macOS. AWS Certified Cloud Practitioner.",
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
    ["I build", "AI features."],
  ],
  lede: "I'm Manav Kumar, an independent full-stack developer. I build cloud-native web apps with React, Node.js and AWS, and add AI to them: LLM integrations with OpenAI, Claude and Gemini, RAG chatbots and prompt-engineered workflows. I work remotely with clients in the US, UK and Canada, and earlier built operational systems used across 74+ Freecharge branches.",
}

// The report in the hero. `open: true` renders a status of "open" instead of "pass".
export const checks = [
  {
    what: "Builds complete products",
    detail: "React, Next.js, Node.js, MongoDB, MySQL and AWS",
  },
  {
    what: "Puts AI into real products",
    detail: "OpenAI, Claude and Gemini APIs, RAG chatbots, prompt engineering",
  },
  {
    what: "Runs in production",
    detail: "Operations panel used across 74+ branches, HRMS across 70+ offices",
  },
  {
    what: "Makes things faster",
    detail: "25% lower API latency, 40% faster deployments",
  },
  {
    what: "Open for new projects",
    detail: "Web apps, AI features, dashboards and APIs",
    open: true,
  },
]

// To add a project, add one block anywhere in this list. Order = priority: the first
// `initial` rows are always visible, the rest sit behind "Show more", so the list can
// grow to dozens of projects without making the page long.
// Optional per project: href (live site) and repo (code). A link shows when it is set.
export const work = {
  initial: 5,
  items: [
    {
      name: "AI Customer Support Assistant",
      context: "Freelance client project",
      summary:
        "A RAG-based support chatbot with streaming responses and conversation memory. It retrieves answers from the client's own knowledge base instead of giving generic model output.",
      tags: ["React.js", "OpenAI and Claude APIs", "LangChain", "RAG"],
    },
    {
      name: "HQ",
      context: "Independent project, private",
      summary:
        "A central license and remote-control server. Every client app, website or extension calls it on startup to learn whether to run, show maintenance, block access or display a custom message, so any app's state changes instantly with zero redeployment. The control API, an admin dashboard for app states and a Studio workspace for tracking projects live in one backend service.",
      tags: ["Node.js", "Express.js", "MongoDB"],
    },
    {
      name: "Cascade",
      context: "Open source, macOS",
      summary:
        "A free download manager for macOS in the spirit of Internet Download Manager. It splits each download across up to 16 parallel connections for faster transfers.",
      tags: ["Open source", "macOS", "Parallel downloads"],
      repo: "https://github.com/syncxy/YOUR_CASCADE_REPO",
    },
    {
      name: "Operations Panel",
      context: "Freecharge, production",
      summary:
        "Admin dashboard used across 74+ branches. I optimised its Gold Loan and UPI workflows, cutting API latency by 25%, and led its migration from a legacy system to a modern, scalable platform with zero disruption to daily operations.",
      tags: ["Next.js", "React", "Node.js", "AWS", "Microservices"],
    },
    {
      name: "HR Management System",
      context: "Freecharge, production",
      summary:
        "An HRMS designed and built on AWS infrastructure. It now underpins HR operations across 70+ offices nationwide, covering onboarding, performance reviews and leave management.",
      tags: ["Next.js", "React", "Redux", "Express", "MongoDB", "AWS"],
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
  ],
}

export const experience = [
  {
    period: "Mar 2025 to present",
    role: "Freelance full-stack developer (contract)",
    org: "Independent, remote. Clients in the US, UK and Canada",
    points: [
      "Deliver full-stack, cloud-native web applications for international clients, with AI-enhanced features as a core differentiator.",
      "Integrate LLM APIs (OpenAI, Claude, Gemini) into client applications, building conversational UIs, AI chatbots and context-aware features with prompt engineering and RAG techniques.",
      "Architect and deploy React.js and Node.js applications on AWS (EC2, S3, Lambda), with secure, scalable backend communication through RESTful APIs and third-party services.",
      "Design AI-powered workflows that reduced repetitive manual tasks for clients, improving operational efficiency across projects.",
    ],
  },
  {
    period: "Sep 2024 to Mar 2025",
    role: "Software developer",
    org: "Freecharge Payments Technologies, Gurugram",
    points: [
      "Optimised Gold Loan and UPI workflows in the Ops Panel (74+ branches), reducing API latency by 25% and improving data integrity and reliability at scale.",
      "Designed and built an HRMS on AWS infrastructure, now underpinning HR operations across 70+ offices nationwide.",
      "Led the migration of the core Operations Panel from a legacy system to a modern, scalable platform with zero disruption to daily operations.",
      "Overhauled the legacy codebase for maintainability and implemented secure backend integrations across a microservices architecture.",
    ],
  },
  {
    period: "Mar 2024 to Aug 2024",
    role: "Software developer",
    org: "Compitcom, Jaipur",
    points: [
      "Built and shipped multiple MERN stack client applications, improving deployment speed by 40% through CI/CD pipelines and AWS services.",
      "Deployed and maintained backend infrastructure on AWS using serverless architecture, ensuring efficient scaling and performance.",
      "Owned end-to-end frontend and backend development across projects, with a focus on clean code, scalability and delivery speed.",
    ],
  },
]

export const education = [
  {
    period: "2020 to 2024",
    role: "B.Tech, Artificial Intelligence and Data Science",
    org: "Poornima Institute of Engineering & Technology",
    points: ["GPA: 8.1 / 10."],
  },
]

export const achievements = [
  { kind: "Certification", text: "AWS Certified Cloud Practitioner" },
  { kind: "Certification", text: "Microsoft Certified: Azure Data Fundamentals" },
  { kind: "Research", text: "Published research on sustainable plastic usage, Environmental Science Journal" },
  { kind: "Publication", text: "Project ProNotes, published in the International Journal" },
  { kind: "Open source", text: "Active open-source contributor on GitHub" },
]

export const skills = [
  {
    group: "AI and APIs",
    items: [
      "OpenAI API",
      "Claude API",
      "Gemini API",
      "LangChain",
      "Prompt engineering",
      "RAG",
      "AI chatbots",
      "REST API integration",
    ],
  },
  {
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C and C++", "HTML", "CSS"],
  },
  {
    group: "Frameworks",
    items: ["React.js", "Next.js", "Node.js", "Express.js", "Redux", "Bootstrap", "SCSS"],
  },
  {
    group: "Cloud and DevOps",
    items: [
      "AWS (EC2, S3, Lambda)",
      "Docker",
      "CI/CD",
      "GitHub Actions",
      "Jenkins",
      "Linux",
      "Serverless",
    ],
  },
  {
    group: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    group: "Testing and tools",
    items: ["Postman", "Selenium", "JUnit", "Cucumber (BDD)", "Agile", "WebRTC", "Microservices"],
  },
]

export const freelance = {
  lede: "From a single fix to a full product. Tell me what you need and I'll tell you honestly whether I'm the right person for it.",
  offers: [
    {
      title: "AI integration",
      href: "/hire/ai-integration-developer/",
      text: "OpenAI, Claude and Gemini APIs inside your product: RAG chatbots that answer from your own knowledge base, conversational UIs, and prompt-engineered workflows that cut repetitive manual work.",
    },
    {
      title: "Websites and web apps",
      href: "/hire/react-nextjs-developer/",
      text: "Cloud-native React or Next.js front ends with a Node.js back end, built end to end and deployed on AWS.",
    },
    {
      title: "Dashboards and internal tools",
      text: "Admin panels, reporting and workflow tools, the kind of system I built for 74+ branches at Freecharge.",
    },
    {
      title: "APIs and back-end systems",
      href: "/hire/nodejs-mern-developer/",
      text: "REST APIs, microservices, serverless on AWS Lambda, MongoDB or MySQL, and control servers like HQ.",
    },
    {
      title: "Cloud and deployment",
      href: "/hire/aws-serverless-developer/",
      text: "AWS (EC2, S3, Lambda), Docker and CI/CD with GitHub Actions or Jenkins, so releases are fast and repeatable.",
    },
    {
      title: "Performance and testing",
      text: "Slow API or shaky release? I find the cause, fix it and measure the result. Every build ships with tests, using Postman, Selenium, JUnit and Cucumber.",
    },
  ],
  // Pages that go deeper on one search each. Linked from the Services section.
  more: [
    { label: "Hire an AI integration developer", href: "/hire/ai-integration-developer/" },
    { label: "RAG chatbot developer", href: "/hire/rag-chatbot-developer/" },
    { label: "Freelance developer in Bangalore", href: "/hire/freelance-developer-bangalore/" },
    { label: "How to hire a freelance developer", href: "/guides/how-to-hire-a-freelance-developer/" },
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
  tagline: "Full-stack and AI integration for web apps, dashboards & APIs.",
}

// Shown on the page, and published as FAQPage data for search engines and AI assistants.
export const faq = {
  initial: 6,
  items: [
    {
      q: "What do you build as a freelancer?",
      a: "Cloud-native web apps, AI features and chat assistants, dashboards and internal tools, APIs and back-end systems, and the AWS deployment around them. Every build ships with tests.",
    },
    {
      q: "Can you build AI features or chat assistants?",
      a: "Yes, it is my specialty. I integrate OpenAI, Claude and Gemini APIs into real products: RAG chatbots that answer from your own knowledge base, conversational UIs with streaming responses and conversation memory, and prompt-engineered workflows that cut repetitive manual work. My degree is a B.Tech in Artificial Intelligence and Data Science.",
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
      q: "Do you work with clients outside India?",
      a: "Yes. I work remotely with clients in the US, UK and Canada, and I'm based in Bangalore (IST, UTC+5:30).",
    },
    {
      q: "Can you make a slow API or a slow release process faster?",
      a: "Yes. At Freecharge I cut API latency by 25% on the Ops Panel's Gold Loan and UPI workflows while improving data integrity, and at Compitcom I improved deployment speed by 40% with CI/CD pipelines and AWS services. I find the cause first, fix it, then measure the difference.",
    },
    {
      q: "Do you test your work?",
      a: "Yes. Every build ships with tests, using Postman, Selenium, JUnit and Cucumber (BDD). I can also add automated suites to a product you already run, so regressions show up before your users see them.",
    },
    {
      q: "What technologies do you use?",
      a: "React.js, Next.js, Node.js, Express and Redux; MongoDB and MySQL; JavaScript, TypeScript and Python; AWS (EC2, S3, Lambda), Docker, CI/CD and GitHub Actions; LangChain and the OpenAI, Claude and Gemini APIs; Postman, Selenium, JUnit and Cucumber for testing.",
    },
    {
      q: "Who have you built for?",
      a: "Clients in the US, UK and Canada as an independent developer, operational systems used across 74+ branches and 70+ offices at Freecharge, and my own products: HQ, a license and remote-control server, and Cascade, an open-source download manager for macOS.",
    },
    {
      q: "Are you certified?",
      a: "Yes: AWS Certified Cloud Practitioner and Microsoft Certified: Azure Data Fundamentals. I also have published research and an open-source track record on GitHub.",
    },
    {
      q: "Are you available for new projects?",
      a: "Yes, I'm taking on new freelance projects. Send a short brief and you'll get a reply from me directly.",
    },
  ],
}
