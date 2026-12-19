// Content for the pages that sit behind the home page. Each one targets a different
// search a client actually makes, and each is written from facts in the resume.
// Draft status: read every page once and edit anything that does not sound like you.
//
// Markup in text: [link text](/path/) becomes a link. Everything else is plain text.
// Sections: { h2, p: [paragraphs], ul: [bullets], ol: [numbered steps] }

export const PUBLISHED = "2026-12-19"

export const pages = [
  {
    path: "/hire/ai-integration-developer/",
    kind: "service",
    short: "AI integration developer",
    blurb: "OpenAI, Claude and Gemini inside your product.",
    title: "Hire an AI Integration Developer | OpenAI, Claude, Gemini",
    description:
      "Freelance developer who integrates OpenAI, Claude and Gemini into real products: RAG chatbots, conversational UIs and AI workflows. Remote, based in Bangalore.",
    h1: "Hire an AI integration developer",
    intro:
      "I add AI to products people already use, or build new products with AI at the core. In practice that means connecting the OpenAI, Claude or Gemini API to your data and your users so the result is accurate enough to trust and simple enough to maintain. I work remotely from Bangalore with clients in the US, UK and Canada.",
    sections: [
      {
        h2: "What I build with LLM APIs",
        ul: [
          "Chatbots and assistants that answer from your own content using retrieval-augmented generation (RAG), so replies come from your documents instead of the model's general knowledge.",
          "Conversational interfaces with streaming responses and conversation memory, so the experience feels immediate and keeps its context.",
          "Prompt-engineered workflows that take over repetitive manual work, such as sorting, summarizing, drafting and extracting information.",
          "Context-aware features inside an existing app, using what the product already knows about the user and their task.",
        ],
      },
      {
        h2: "OpenAI, Claude and Gemini",
        p: [
          "Each provider has strengths, and the best choice depends on the task, response speed, running cost and where your data is allowed to go. I work with all three, and I would rather test your real examples than choose by habit. If a feature works well on a smaller, cheaper model, I will tell you.",
        ],
      },
      {
        h2: "AI work I have shipped",
        p: [
          "For a freelance client I built an AI customer support assistant with React, the OpenAI and Claude APIs and LangChain. It is a RAG chatbot with streaming responses and conversation memory, and it retrieves answers from the client's own knowledge base instead of giving generic model output. Read more about how that kind of system works in [what is a RAG chatbot](/guides/what-is-a-rag-chatbot/).",
          "Across other client projects I designed AI-powered workflows that reduced repetitive manual tasks and improved operational efficiency. My degree is a B.Tech in Artificial Intelligence and Data Science.",
        ],
      },
      {
        h2: "The product around the AI",
        p: [
          "An AI feature is only useful inside a working product. I build the whole thing: React or Next.js on the front end, Node.js on the back end, deployment on AWS, and tests. The AI feature ships with the login, data handling and deployment a real product needs, not as a demo.",
        ],
      },
      {
        h2: "How an AI project runs",
        ol: [
          "Brief. You describe the task and share real examples of the questions or documents involved.",
          "Plan. You get a written scope, approach, timeline and price before any code is written.",
          "Build. Working versions you can try with your own examples while I build.",
          "Test and hand over. Checks against real examples, deployment, and a walkthrough so you can run it without me.",
        ],
      },
      {
        h2: "What I need from you",
        ul: [
          "Examples of the real questions or tasks the AI should handle.",
          "The content or data it should use.",
          "Someone who can judge whether the answers are good.",
          "A decision on where your data may be sent. I will explain the options.",
        ],
      },
    ],
    faq: [
      {
        q: "Can you add AI to an existing app?",
        a: "Yes. Most AI work is an addition to something that already exists: an assistant in a support area, a feature in a dashboard, a workflow behind the scenes. I read the existing code first and fit the feature into it.",
      },
      {
        q: "Will the AI make things up?",
        a: "Models can produce wrong answers, so I design for it. For knowledge-based assistants I use RAG so answers come from your content, and I build the assistant to say when it does not have an answer. That reduces wrong answers but cannot reduce them to zero, so I test against real questions before launch.",
      },
      {
        q: "Which AI provider is best?",
        a: "It depends on the task, speed, cost and data rules. I work with OpenAI, Claude and Gemini and will recommend one after trying your real examples.",
      },
      {
        q: "Where does my data go?",
        a: "To the model provider you choose, under that provider's terms. I explain the options and what each one means before building, so the decision is yours.",
      },
      {
        q: "How much does it cost?",
        a: "Every project is quoted in writing after a short brief, before any code is written. The running cost of the AI provider is separate, and I help you estimate it.",
      },
    ],
    related: [
      "/hire/rag-chatbot-developer/",
      "/hire/react-nextjs-developer/",
      "/hire/aws-serverless-developer/",
      "/guides/what-is-a-rag-chatbot/",
    ],
  },

  {
    path: "/hire/rag-chatbot-developer/",
    kind: "service",
    short: "RAG chatbot developer",
    blurb: "A chatbot that answers from your own content.",
    title: "Hire a RAG Chatbot Developer | LangChain, OpenAI, Claude",
    description:
      "Freelance RAG chatbot developer. Assistants that answer from your own knowledge base, with streaming and memory, built with LangChain, OpenAI and Claude.",
    h1: "Hire a RAG chatbot developer",
    intro:
      "A RAG chatbot answers questions from your own content. Instead of relying on what a language model remembers from the internet, it first finds the relevant passages in your documents, then asks the model to answer using those passages. I build these with LangChain and the OpenAI, Claude and Gemini APIs.",
    sections: [
      {
        h2: "How a RAG chatbot works",
        ol: [
          "Your content, such as help articles, product documentation, policies or an internal wiki, is prepared and split into searchable pieces.",
          "Each piece is indexed so it can be found by meaning, not only by matching words.",
          "When someone asks a question, the system retrieves the most relevant pieces.",
          "The model writes an answer from those pieces, streamed to the user as it is generated, and the conversation is remembered across turns.",
        ],
      },
      {
        h2: "Why not just use a general chatbot",
        p: [
          "A general model does not know your pricing, policies or product, and when it does not know it can still sound confident. Grounding every answer in your own knowledge base keeps replies specific to your business and easier to check.",
        ],
      },
      {
        h2: "What I built",
        p: [
          "For a freelance client I built a RAG-based customer support assistant with React.js, the OpenAI and Claude APIs and LangChain. It has streaming responses and conversation memory, and it retrieves answers from the client's own knowledge base instead of giving generic model output.",
        ],
      },
      {
        h2: "When RAG is the right choice",
        ul: [
          "You have a large or frequently changing body of content.",
          "Customers or staff keep asking the same questions.",
          "Answers must come from approved material.",
        ],
      },
      {
        h2: "When it is not",
        p: [
          "For a handful of fixed questions, a simple scripted assistant is cheaper and more predictable. For live facts such as an order status, the assistant should query your system directly rather than search documents. I will tell you honestly if a simpler approach fits better.",
        ],
      },
      {
        h2: "What makes the difference",
        ul: [
          "The quality and structure of your source content.",
          "How the content is split and retrieved.",
          "What the assistant does when it cannot find an answer.",
          "Testing against real questions before launch.",
        ],
        p: [
          "Most of the quality comes from the preparation and the testing, not from the choice of model.",
        ],
      },
      {
        h2: "What I deliver",
        p: [
          "A working chatbot inside your product, whether a web app or a support page, the process for refreshing it when your content changes, deployment on AWS, tests, and a walkthrough. Scope is agreed in writing before any code is written.",
        ],
      },
    ],
    faq: [
      {
        q: "How long does it take?",
        a: "It depends on how much content there is and where it lives. I give a timeline in the written plan before work starts.",
      },
      {
        q: "Can the chatbot show where an answer came from?",
        a: "Yes. Because answers are built from retrieved passages, showing the source documents is usually part of the design.",
      },
      {
        q: "Can it use private documents?",
        a: "Yes. I design retrieval so it only uses content you provide, and we agree up front who can see what and where the data is stored.",
      },
      {
        q: "Do you need to fine-tune a model?",
        a: "Usually not. RAG is generally cheaper and easier to keep current than fine-tuning, because updating the chatbot means updating the content rather than retraining a model.",
      },
    ],
    related: [
      "/hire/ai-integration-developer/",
      "/guides/what-is-a-rag-chatbot/",
      "/hire/aws-serverless-developer/",
      "/hire/nodejs-mern-developer/",
    ],
  },

  {
    path: "/hire/react-nextjs-developer/",
    kind: "service",
    short: "React and Next.js developer",
    blurb: "Dashboards, products and internal tools in production.",
    title: "Hire a React and Next.js Developer | Freelance, Remote",
    description:
      "Freelance React and Next.js developer with dashboards in production across 74+ branches. Web apps, internal tools and AI interfaces, built and tested.",
    h1: "Hire a React and Next.js developer",
    intro:
      "I build React and Next.js applications from first screen to deployment: customer-facing products, dashboards and internal tools. My production work includes the Freecharge Operations Panel used across 74+ branches and an HRMS that underpins HR operations across 70+ offices.",
    sections: [
      {
        h2: "What I build",
        ul: [
          "Dashboards and admin panels that non-technical teams use every day.",
          "Product front ends with real data, forms and workflows behind them.",
          "Conversational interfaces for AI features, with streaming responses.",
          "Full MERN applications, with the back end built by the same person.",
        ],
      },
      {
        h2: "React or Next.js",
        p: [
          "A plain React app is a good fit for tools behind a login, like dashboards. Next.js adds server rendering and routing, which matters when pages need to load fast or be found by search engines. I choose based on how your product is used, and I explain the trade-off before building.",
        ],
      },
      {
        h2: "Experience in production",
        p: [
          "At Freecharge I optimised the Gold Loan and UPI workflows in the Operations Panel, cutting API latency by 25%, and led the panel's migration from a legacy system to a modern, scalable platform with zero disruption to daily operations. I also designed and built the HRMS on AWS, now used across 70+ offices.",
          "At Compitcom I built and shipped multiple MERN stack client applications and owned both the front end and back end from start to finish.",
        ],
      },
      {
        h2: "How I build front ends",
        ul: [
          "React.js and Next.js with Redux where application state gets complex, and TypeScript where it pays for itself.",
          "Styling with SCSS or Bootstrap, matched to your design.",
          "Tests and CI/CD with GitHub Actions or Jenkins, so each change is checked before it ships.",
        ],
      },
      {
        h2: "Taking over an existing codebase",
        p: [
          "At Freecharge I overhauled a legacy codebase for maintainability. If you have a React or Next.js app that is hard to change, I can read it, tell you what is worth keeping, and improve it step by step.",
        ],
      },
    ],
    faq: [
      {
        q: "Do you build the back end as well?",
        a: "Yes. I build the front end and the back end, with Node.js, Express, MongoDB or MySQL, so one person owns the whole product.",
      },
      {
        q: "Can you work on an existing React app?",
        a: "Yes. I can add features, fix problems or modernize it gradually without stopping the work your team depends on.",
      },
      {
        q: "Can you add an AI chat to my web app?",
        a: "Yes. See [AI integration](/hire/ai-integration-developer/): I build conversational interfaces with streaming responses on top of the OpenAI, Claude and Gemini APIs.",
      },
      {
        q: "How do you price a project?",
        a: "I quote in writing after a short brief, before any code is written, so you know the scope, timeline and price up front.",
      },
    ],
    related: [
      "/hire/nodejs-mern-developer/",
      "/hire/ai-integration-developer/",
      "/hire/aws-serverless-developer/",
      "/hire/freelance-developer-bangalore/",
    ],
  },

  {
    path: "/hire/nodejs-mern-developer/",
    kind: "service",
    short: "Node.js and MERN developer",
    blurb: "APIs, databases and back-end systems.",
    title: "Hire a Node.js and MERN Stack Developer | Freelance",
    description:
      "Freelance Node.js and MERN stack developer. REST APIs, MongoDB, MySQL, microservices and back ends, delivered end to end with tests and AWS deployment.",
    h1: "Hire a Node.js and MERN stack developer",
    intro:
      "I build the server side of products: APIs, databases and the services behind them, with Node.js, Express, MongoDB and MySQL. I also build complete MERN applications, as I did for multiple client projects at Compitcom.",
    sections: [
      {
        h2: "What I build",
        ul: [
          "REST APIs and integrations with third-party services.",
          "Complete MERN stack applications, from database to interface.",
          "Microservices. At Freecharge I implemented secure backend integrations across a microservices architecture.",
          "Control and licensing servers, like my own HQ project.",
          "Authentication, such as JWT-based login, as in my Task Management API.",
        ],
      },
      {
        h2: "Evidence",
        p: [
          "HQ is a private license and remote-control server I designed. Every client app, website or extension calls it on startup to learn whether to run, show maintenance, block access or display a custom message, so any app's state changes instantly with zero redeployment. The control API, an admin dashboard for app states and a Studio workspace for tracking projects live in one backend service.",
          "At Freecharge I cut API latency by 25% on the Gold Loan and UPI workflows in the Operations Panel while improving data integrity and reliability at scale. At Compitcom I deployed and maintained serverless back-end infrastructure on AWS.",
        ],
      },
      {
        h2: "MongoDB or MySQL",
        p: [
          "MongoDB suits data whose shape changes often and is read as whole documents. MySQL suits data with strict relationships and reporting needs. Plenty of products use both. I recommend one after looking at what you actually store and how you query it.",
        ],
      },
      {
        h2: "Built to be tested and handed over",
        p: [
          "Every build ships with tests, using Postman for APIs and tools such as Selenium, JUnit and Cucumber (BDD) where they fit. You receive working, deployed code and a walkthrough so you can run it without me.",
        ],
      },
    ],
    faq: [
      {
        q: "Can you fix a slow or fragile API?",
        a: "Yes. I find the cause first, fix it, then measure the difference. At Freecharge that work cut API latency by 25% on two critical workflows.",
      },
      {
        q: "Should I use MongoDB or MySQL?",
        a: "It depends on how your data is shaped and queried. I recommend one after a short look at your use case, and I will tell you if a mix makes sense.",
      },
      {
        q: "Can you build on serverless?",
        a: "Yes. I have deployed serverless back ends on AWS Lambda. See [AWS and serverless development](/hire/aws-serverless-developer/).",
      },
      {
        q: "Do you build the front end too?",
        a: "Yes, with [React and Next.js](/hire/react-nextjs-developer/), so one person owns the whole product.",
      },
    ],
    related: [
      "/hire/react-nextjs-developer/",
      "/hire/aws-serverless-developer/",
      "/hire/ai-integration-developer/",
      "/hire/freelance-developer-bangalore/",
    ],
  },

  {
    path: "/hire/aws-serverless-developer/",
    kind: "service",
    short: "AWS and serverless developer",
    blurb: "Cloud-native builds, CI/CD and fast releases.",
    title: "Hire an AWS and Serverless Developer | Lambda, EC2, S3",
    description:
      "Freelance AWS developer: Lambda and serverless back ends, EC2, S3, Docker and CI/CD. AWS Certified Cloud Practitioner. Faster, repeatable releases for web apps.",
    h1: "Hire an AWS and serverless developer",
    intro:
      "I build and deploy applications on AWS: EC2 for long-running services, S3 for storage and static hosting, and Lambda for serverless back ends. I hold the AWS Certified Cloud Practitioner certification and have shipped production work on AWS for Freecharge, Compitcom and my freelance clients.",
    sections: [
      {
        h2: "What I set up",
        ul: [
          "Serverless APIs and back ends on AWS Lambda.",
          "Storage and static hosting on S3.",
          "Long-running services on EC2, containerized with Docker.",
          "CI/CD with GitHub Actions or Jenkins, so each change is tested and deployed automatically.",
        ],
      },
      {
        h2: "Serverless or servers",
        p: [
          "Serverless is a good fit when traffic is uneven and you do not want to manage machines, because it scales with demand and you pay for what runs. Servers are a better fit for steady, long-running work. I choose by how your product behaves, and I explain the reasoning.",
        ],
      },
      {
        h2: "Results from real projects",
        p: [
          "At Compitcom I improved deployment speed by 40% through CI/CD pipelines and AWS services, and deployed and maintained serverless back-end infrastructure. At Freecharge I designed and built an HRMS on AWS infrastructure that now underpins HR operations across 70+ offices, and I led the migration of the core Operations Panel from a legacy system to a modern, scalable platform with zero disruption.",
        ],
      },
      {
        h2: "About the certification",
        p: [
          "AWS Certified Cloud Practitioner is a foundational certification. My depth comes from shipping real systems on AWS, and the certificate is the independent confirmation of the fundamentals.",
        ],
      },
    ],
    faq: [
      {
        q: "Can you migrate our product to AWS?",
        a: "I led a migration of Freecharge's core Operations Panel from a legacy system to a modern, scalable platform with zero disruption to daily operations. I plan migrations so the business keeps running while the move happens.",
      },
      {
        q: "Can you speed up our release process?",
        a: "Yes. At Compitcom, CI/CD pipelines and AWS services improved deployment speed by 40%. I start by finding where releases lose time.",
      },
      {
        q: "Do you handle ongoing operations?",
        a: "I build and hand over, with a walkthrough so you can run it. Anything ongoing is something we agree on up front.",
      },
      {
        q: "Can you deploy AI features on AWS?",
        a: "Yes. I deploy applications that use the OpenAI, Claude and Gemini APIs on AWS. See [AI integration](/hire/ai-integration-developer/).",
      },
    ],
    related: [
      "/hire/nodejs-mern-developer/",
      "/hire/ai-integration-developer/",
      "/hire/react-nextjs-developer/",
      "/hire/freelance-developer-bangalore/",
    ],
  },

  {
    path: "/hire/freelance-developer-bangalore/",
    kind: "service",
    short: "Freelance developer in Bangalore",
    blurb: "Based in Bangalore, working with clients worldwide.",
    title: "Freelance Full-Stack and AI Developer in Bangalore",
    description:
      "Manav Kumar is a freelance full-stack and AI integration developer in Bangalore, working remotely with clients in India, the US, UK and Canada.",
    h1: "Freelance full-stack and AI developer in Bangalore",
    intro:
      "I'm Manav Kumar, a freelance developer based in Bangalore. I build web apps, AI features, dashboards and back-end systems for startups and companies, and my clients are in India as well as the US, UK and Canada.",
    sections: [
      {
        h2: "Who I work with",
        ul: [
          "Founders who need a first version of a product built end to end.",
          "Teams that want AI features, such as a chatbot that answers from their own content.",
          "Businesses that need a dashboard or internal tool their staff will actually use.",
          "Teams with a slow API or a slow release process.",
        ],
      },
      {
        h2: "Working remotely from Bangalore",
        p: [
          "I'm in India Standard Time (UTC+5:30) and have delivered remotely for international clients since March 2025. At the start of a project we agree how and when to talk, including a call window that suits your time zone.",
        ],
      },
      {
        h2: "Track record",
        p: [
          "I built operational systems at Freecharge used across 74+ branches, designed an HRMS on AWS now used across 70+ offices, and shipped MERN stack client applications at Compitcom. As a freelancer I integrate the OpenAI, Claude and Gemini APIs into client products.",
        ],
      },
      {
        h2: "What you get",
        ol: [
          "A written scope, timeline and price before any code is written.",
          "Working versions you can click through during the build.",
          "Tests, deployment, and a walkthrough so you can run it without me.",
        ],
      },
      {
        h2: "What I build",
        p: [
          "See [AI integration](/hire/ai-integration-developer/), [React and Next.js](/hire/react-nextjs-developer/), [Node.js and MERN](/hire/nodejs-mern-developer/) and [AWS and serverless](/hire/aws-serverless-developer/) for the details of each.",
        ],
      },
    ],
    faq: [
      {
        q: "Do you work with clients outside India?",
        a: "Yes. I work remotely with clients in the US, UK and Canada as well as India.",
      },
      {
        q: "Are you available for new projects?",
        a: "Yes, I'm taking on new freelance projects.",
      },
      {
        q: "How do I get started?",
        a: "Send a short description of what you want built through the form on the home page, or email reachformanav@gmail.com. You get a reply from me directly.",
      },
    ],
    related: [
      "/hire/ai-integration-developer/",
      "/hire/react-nextjs-developer/",
      "/hire/nodejs-mern-developer/",
      "/guides/how-to-hire-a-freelance-developer/",
    ],
  },

  {
    path: "/guides/what-is-a-rag-chatbot/",
    kind: "guide",
    short: "What is a RAG chatbot?",
    blurb: "A plain-English guide for founders and teams.",
    title: "What Is a RAG Chatbot? A Plain-English Guide",
    description:
      "What a RAG chatbot is, how retrieval-augmented generation works step by step, when a business needs one, and when a simpler tool is the better choice.",
    h1: "What is a RAG chatbot?",
    intro:
      "If you have asked a general chatbot about your own company and got a confident wrong answer, you have met the problem RAG solves. This guide explains what a RAG chatbot is, how it works and when a business actually needs one, in plain English.",
    sections: [
      {
        h2: "What RAG stands for",
        p: [
          "RAG means retrieval-augmented generation. Retrieval is finding the right information. Augmented means adding it to the question. Generation is the language model writing the answer.",
          "Put together: find the relevant passages in your content, give them to the model along with the question, and have it answer from them.",
        ],
      },
      {
        h2: "How it works, step by step",
        ol: [
          "Collect your content: help articles, product documentation, policies, an internal wiki, past answers.",
          "Split it into passages small enough to be useful on their own.",
          "Index the passages so they can be searched by meaning, not only by exact words.",
          "When a question arrives, retrieve the passages most relevant to it.",
          "Ask the model to answer using those passages, and show which sources it used.",
          "Keep the conversation in memory so follow-up questions make sense.",
        ],
      },
      {
        h2: "RAG compared with the alternatives",
        ul: [
          "A plain chatbot knows the general internet but not your business, and can sound sure when it is wrong.",
          "Pasting all your content into every request works for a small amount of text, then becomes slow and costly as it grows.",
          "Fine-tuning teaches a model a style or format through training. It is a poor way to add facts that keep changing.",
          "RAG keeps the knowledge in your content, so updating the chatbot means updating the content.",
        ],
      },
      {
        h2: "When a business needs RAG",
        ul: [
          "Customers or staff ask the same questions again and again.",
          "Your content is large, spread across places, or changes often.",
          "Answers must follow approved material.",
          "People lose time searching documents for answers that already exist.",
        ],
      },
      {
        h2: "When it is the wrong tool",
        ul: [
          "You have a few fixed questions. A scripted assistant is cheaper and more predictable.",
          "The answer is a live fact, like an order status. The assistant should query your system, not search documents.",
          "The decision needs human judgement. A chatbot should hand over to a person.",
        ],
      },
      {
        h2: "What decides whether it works",
        ul: [
          "The quality and structure of your source content.",
          "How the content is split and retrieved.",
          "What the assistant does when it cannot find an answer. It should say so.",
          "Testing against real questions before launch.",
          "Who is allowed to see which content.",
          "Keeping the content current after launch.",
        ],
        p: [
          "Most of the quality comes from preparation and testing, not from which model you pick.",
        ],
      },
      {
        h2: "What drives the cost",
        p: [
          "Prices vary too much to quote here, but the drivers are consistent: how much content there is and what format it is in, how many people ask how many questions, which model you use, what it needs to connect to, whether access must be restricted, and how much ongoing maintenance you want.",
        ],
      },
      {
        h2: "How to get started",
        p: [
          "Collect twenty or thirty real questions your customers or staff ask, and the documents that answer them. That list is the most useful thing you can bring to a developer, and it becomes the test set that shows whether the chatbot works.",
          "I build RAG chatbots with LangChain and the OpenAI, Claude and Gemini APIs, including a support assistant for a freelance client that answers from the client's own knowledge base. Details are on the [RAG chatbot developer](/hire/rag-chatbot-developer/) page.",
        ],
      },
    ],
    faq: [
      {
        q: "Is RAG the same as fine-tuning?",
        a: "No. Fine-tuning changes the model through additional training. RAG leaves the model alone and gives it the right passages from your content for each question.",
      },
      {
        q: "Does RAG stop a chatbot from making things up?",
        a: "It reduces it by grounding answers in your content, but it does not remove it. Good systems also say when they cannot find an answer and are tested on real questions.",
      },
      {
        q: "Can a RAG chatbot use private documents?",
        a: "Yes, as long as it is designed so it only retrieves what a given person is allowed to see, and you are comfortable with where the data is stored and sent.",
      },
    ],
    related: [
      "/hire/rag-chatbot-developer/",
      "/hire/ai-integration-developer/",
      "/guides/how-to-hire-a-freelance-developer/",
    ],
  },

  {
    path: "/guides/how-to-hire-a-freelance-developer/",
    kind: "guide",
    short: "How to hire a freelance developer",
    blurb: "A checklist: what to ask, what to check, what to avoid.",
    title: "How to Hire a Freelance Developer: A Practical Checklist",
    description:
      "A practical checklist for hiring a freelance developer: where to look, what to check, questions to ask, red flags, and how to agree scope, price and ownership.",
    h1: "How to hire a freelance developer",
    intro:
      "Hiring a freelance developer goes well when you know what you want, check the right things, and agree the details in writing. This is the checklist I would use if I were the one hiring. It is general guidance, not legal advice.",
    sections: [
      {
        h2: "1. Decide the outcome, not the technology",
        p: [
          "Write down what should be true when the project is done: who uses it, what they can do, and how you will know it works. You do not need to choose a framework. A good developer will recommend one and explain why.",
        ],
      },
      {
        h2: "2. Where to look",
        ul: [
          "Freelance marketplaces give you a large pool and some payment protection, at the cost of fees and a lot of profiles to sort through.",
          "Direct routes, such as referrals, LinkedIn, GitHub and personal sites, give you more context about a person's real work and let you talk to them directly.",
          "Both can work. What matters is how much evidence you can find about the person.",
        ],
      },
      {
        h2: "3. What to check before you hire",
        ul: [
          "Work that resembles your problem, and what the person actually did on it.",
          "Code or a live product you can look at, such as a GitHub profile.",
          "Results described in specifics, not adjectives.",
          "A way to verify them: a LinkedIn profile, certifications, or a client who will confirm.",
          "How they explain things in a short call. You want clear answers, not jargon.",
        ],
      },
      {
        h2: "4. Questions worth asking",
        ol: [
          "What have you built that is closest to this?",
          "What would you need from me to start?",
          "What are the biggest risks in this project?",
          "How will I see progress along the way?",
          "How do you test your work?",
          "What happens if the scope changes?",
          "Who owns the code and the accounts when we finish?",
          "How do you handle questions after delivery?",
          "What will you not do, or not be the right person for?",
          "How and how often will we communicate?",
        ],
      },
      {
        h2: "5. Red flags",
        ul: [
          "A price and timeline with no questions asked about the work.",
          "Promises of guaranteed results or guaranteed rankings.",
          "No examples, or examples they cannot explain.",
          "Reluctance to put scope and price in writing.",
          "Requests to keep the code or accounts in their name.",
          "Pressure to decide fast.",
        ],
      },
      {
        h2: "6. Agree scope, price and milestones in writing",
        p: [
          "A short written agreement should list what will be built, what is out of scope, the timeline, the price, how changes are handled, and how payment is tied to progress. Fixed prices suit well-defined work. Hourly or time-boxed arrangements suit exploratory work. Either is fine when both sides understand it.",
        ],
      },
      {
        h2: "7. Own your work",
        ul: [
          "Keep the code in a repository you own and give the developer access, rather than the other way round.",
          "Keep hosting, domain and third-party accounts in your name.",
          "Ask for credentials and setup notes at handover.",
          "Agree in writing that you own the finished work.",
        ],
      },
      {
        h2: "8. Testing, handover and support",
        p: [
          "Ask how the developer tests, and ask to see the project working before the final payment. Agree what a handover includes, such as deployment, a walkthrough and notes, and what happens if you find a problem afterwards.",
        ],
      },
      {
        h2: "How I work",
        p: [
          "I'm a freelance full-stack and AI integration developer based in Bangalore. You get a written scope, timeline and price before any code is written, working versions during the build, tests, and a walkthrough at the end. You work with me directly, not through a sales team. If a project is not a good fit for my skills, I will say so. See [what I build](/hire/) and [how to start a project](/#contact).",
        ],
      },
    ],
    faq: [
      {
        q: "Should I hire a freelancer or an agency?",
        a: "A freelancer suits focused work where you want direct contact with the person building it. An agency suits large projects that need many roles at once. Neither is better in general.",
      },
      {
        q: "Fixed price or hourly?",
        a: "Fixed price works when the scope is clear. Hourly or time-boxed work suits discovery and changing requirements. Many projects start time-boxed and move to fixed once the scope is known.",
      },
      {
        q: "How do I protect my ownership of the work?",
        a: "Keep the repository and accounts in your name, and agree in writing that you own the finished work. For anything important, have a lawyer review the agreement.",
      },
    ],
    related: [
      "/hire/",
      "/hire/ai-integration-developer/",
      "/hire/freelance-developer-bangalore/",
    ],
  },
]

// Index pages that list the pages above.
export const hubs = [
  {
    path: "/hire/",
    kind: "hub",
    crumb: "Hire",
    title: "Hire a Freelance Full-Stack and AI Developer | Manav Kumar",
    description:
      "Hire Manav Kumar, a freelance full-stack and AI integration developer: AI features, RAG chatbots, React, Next.js, Node.js and AWS. Remote, from Bangalore.",
    h1: "Hire a freelance full-stack and AI developer",
    intro:
      "I'm Manav Kumar, a freelance developer based in Bangalore. I build cloud-native web apps and add AI to them, for clients in India, the US, UK and Canada. Pick the page that matches what you need, or start a project and tell me directly.",
    listHeading: "What I can build for you",
    group: "service",
    extra: {
      heading: "Guides",
      group: "guide",
    },
  },
  {
    path: "/guides/",
    kind: "hub",
    crumb: "Guides",
    title: "Guides: Hiring a Freelance Developer and Adding AI | Manav Kumar",
    description:
      "Plain-English guides on how to hire a freelance developer and on what a RAG chatbot is, written by freelance full-stack and AI developer Manav Kumar.",
    h1: "Guides",
    intro:
      "Plain-English guides from my own work: how to hire a freelance developer well, and what the AI features people ask about actually involve.",
    listHeading: "All guides",
    group: "guide",
  },
]
