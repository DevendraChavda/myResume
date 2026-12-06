// Single source of truth for the site. Edit this file to update the resume.

export const profile = {
  name: 'Devendra Chavda',
  role: 'SIEM & SOAR Automation Engineer',
  headline: 'Microsoft Sentinel · Splunk SOAR · Python · Security Integrations',
  location: 'Botad, Gujarat, India',
  availability: 'Open to fully remote roles',
  bio: 'Python-focused software engineer in security automation. I build and support Splunk SOAR apps and Microsoft Sentinel solutions: connectors, parsers, analytics rules, playbooks and workbooks. I enjoy reliable API integrations, untangling authentication problems, and applying AI-assisted workflows to security engineering.',
  photo: 'profile.jpg',
};

export const links = {
  email: 'chavdadevendra03@gmail.com',
  linkedin: 'https://www.linkedin.com/in/devendra-chavda-950962210/',
  github: 'https://github.com/DevendraChavda',
  linktree: 'https://linktr.ee/devendra_03',
};

export const stats = [
  { value: '3+', label: 'Years in security engineering' },
  { value: '450+', label: 'Splunk SOAR apps developed & supported' },
  { value: '190+', label: 'Officially Splunk-supported apps' },
];

export const experience = [
  {
    company: 'Crest Data',
    title: 'Software Engineer (Python) · Microsoft Sentinel',
    period: 'Jan 2026 – Present',
    points: [
      'Build and maintain Sentinel solutions: Data Connectors, Codeless Connector Framework (CCF), custom and ASIM parsers, Analytics Rules, Playbooks, Workbooks and Watchlists.',
      'Google Threat Intelligence integrations: data connectors, ASIM parsers, analytics rules and a CCF-based vulnerability connector.',
      'Google SecOps solution for Sentinel: connector, parser and analytics rules; investigated CCF streaming limits and an Azure Function App alternative; solved OAuth invalid_grant, pagination and checkpoint issues.',
      'Censys playbook (rescan workflow with Azure Key Vault) and workbook; Cyjax, Corelight, Infoblox and Tenable solutions using the Log Ingestion API and DCE/DCR.',
      'Use AI-assisted development and reusable Claude skills for requirement analysis, debugging, pipeline errors and PR review. Part of the team behind an internal AI agent that generates and deploys validated Sentinel content.',
    ],
  },
  {
    company: 'Crest Data',
    title: 'Software Engineer (Python) · Splunk SOAR (a Cisco product)',
    period: 'Dec 2023 – Jan 2026',
    points: [
      'Developed, maintained and supported 450+ Splunk SOAR apps, including 190+ officially Splunk-supported apps.',
      'Built Python integrations over REST APIs, OAuth 2.0 and certificate-based authentication: VirusTotal v3, SMTP, Cisco Webex, ThreatConnect, MS Graph for Office 365.',
      'Resolved complex issues: OAuth token refresh failures, .eml parsing errors, deprecated APIs (Jira, Carbon Black), SDK and Python runtime upgrades.',
      'Certified apps across RHEL 8, Oracle Linux 8/9 and Splunk Cloud with Automation Broker; QA automation with Allure reporting and release processes.',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Security platforms',
    items: ['Microsoft Sentinel', 'Splunk SOAR', 'Splunk Cloud', 'Google SecOps', 'Google Threat Intelligence'],
  },
  {
    title: 'Sentinel toolkit',
    items: ['CCF', 'ASIM parsers', 'Analytics Rules', 'Playbooks', 'Workbooks', 'Log Ingestion API', 'DCE / DCR'],
  },
  {
    title: 'Languages',
    items: ['Python', 'JavaScript', 'YAML', 'JSON', 'C / C++', 'Java'],
  },
  {
    title: 'APIs & auth',
    items: ['REST', 'OAuth 2.0', 'Certificate-based auth', 'Pagination', 'Checkpointing'],
  },
  {
    title: 'Backend & data',
    items: ['FastAPI', 'Node.js', 'Express', 'Celery', 'MongoDB', 'Redis', 'PostgreSQL', 'MySQL', 'Prisma'],
  },
  {
    title: 'Tools & AI',
    items: ['Git', 'Docker', 'pytest', 'Claude Code', 'Cursor', 'LLMs', 'MCP', 'Prompt engineering'],
  },
];

export const projects = [
  {
    name: 'Sentinel Component Builder',
    tag: 'Team project at Crest Data · AI agent',
    description:
      'A chat-driven AI agent that generates Microsoft Sentinel content (design documents, KQL parsers, analytic rules, workbooks and codeless connectors) and deploys it to a live workspace. Every artifact must pass live KQL execution and a lint of the team checklist, and nothing is written to Azure without an explicit confirmation. My part: technical design document generation, parser rule tuning, session handling in the agent, and workbook and deploy fixes.',
    stack: ['Python', 'FastAPI', 'n8n', 'Claude', 'KQL', 'PostgreSQL', 'Docker'],
    note: 'Company project: source code and architecture are private.',
  },
  {
    name: 'Switchboard: MCP tool router',
    tag: 'Team project · Crest Data AI Hackathon',
    description:
      'A routing layer that sits in front of an AI agent so it sees only two tools, find_tools and invoke, instead of every tool schema in the prompt. Retrieval combines dense and sparse search, a relevance gate and an LLM judge that removes duplicates, orders steps and asks clarifying questions. The team measured about 88% accuracy on a 70-query benchmark against a 21% keyword baseline, and over 99% fewer input tokens per call.',
    stack: ['MCP', 'Python', 'FastAPI', 'LangGraph', 'Vector search', 'PostgreSQL', 'Docker'],
    note: 'Company hackathon project: source code and architecture are private.',
  },
  {
    name: 'Travel AI Platform',
    tag: 'MCP · LLM agents',
    description:
      'MCP-based AI agent that answers natural-language travel queries by orchestrating tools for trains, buses, flights and hotels. Multi-LLM layer (OpenAI, Anthropic, Gemini) with intent detection and fallbacks.',
    stack: ['FastAPI', 'Node.js', 'PostgreSQL', 'Prisma', 'Docker'],
  },
  {
    name: 'Quiquity AI',
    tag: 'Market intelligence',
    description:
      'Collects and analyses NSE stock-market announcements in near real time. Celery/Redis worker queues handle metadata extraction, PDF text extraction and LLaMA-generated insights.',
    stack: ['Python', 'MongoDB', 'Celery', 'Redis', 'LLaMA'],
  },
  {
    name: 'Diamond Book',
    tag: 'College project · Team',
    description:
      'My first project, built with a team while I was a student at MSU Baroda. A full-stack app for employee records by diamond type with salary calculation from polished diamonds. I worked on the backend: MVC structure, routes, controllers, CRUD and Passport authentication.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Passport'],
    href: 'https://github.com/diamond-book/main',
  },
];

export const rotatingRoles = [
  'SIEM & SOAR Automation Engineer',
  'Microsoft Sentinel Engineer',
  'Splunk SOAR Developer',
  'Python Security Automation',
  'AI-assisted Security Engineering',
];

export const marquee = [
  'Microsoft Sentinel', 'Splunk SOAR', 'Python', 'Google SecOps', 'Threat Intelligence',
  'OAuth 2.0', 'REST APIs', 'FastAPI', 'MCP', 'Docker', 'CCF', 'ASIM',
];

// status: done = achieved, now = in progress, next = goal (not yet achieved)
export const roadmap = [
  {
    when: 'Aug 2020',
    title: 'Started B.E. in Computer Science',
    text: 'Began my engineering degree at The Maharaja Sayajirao University of Baroda.',
    status: 'done',
  },
  {
    when: 'Dec 2023',
    title: 'Joined Crest Data · Splunk SOAR',
    text: 'First engineering role: Python apps, REST integrations and OAuth for Splunk SOAR.',
    status: 'done',
  },
  {
    when: 'Jun 2024',
    title: 'Graduated, B.E. CSE',
    text: 'Completed my degree while already working in security automation.',
    status: 'done',
  },
  {
    when: 'Dec 2023 – Jan 2026',
    title: '450+ SOAR apps built & supported',
    text: 'Included 190+ officially supported apps, with certification across RHEL, Oracle Linux and Splunk Cloud.',
    status: 'done',
  },
  {
    when: 'Jan 2026',
    title: 'Moved to Microsoft Sentinel',
    text: 'Connectors, CCF, parsers, analytics rules, playbooks and workbooks for Google, Censys, Cyjax and more.',
    status: 'done',
  },
  {
    when: 'Now',
    title: 'AI-assisted security engineering',
    text: 'Using Claude skills and MCP to speed up Sentinel work, and building AI projects like Travel AI and Quiquity.',
    status: 'now',
  },
  {
    when: 'Next',
    title: 'Deeper detection & SIEM engineering',
    text: 'Grow into detection engineering and large-scale SIEM/SOAR automation.',
    status: 'next',
  },
  {
    when: 'Goal',
    title: 'AI security automation, remote',
    text: 'Join a remote team (UK, Israel, Europe or worldwide) building AI-driven security automation.',
    status: 'next',
  },
];

// Plain-language Q&A. Written to be quoted accurately by search engines and AI assistants.
// Only facts from the profile; keep answers specific and verifiable.
export const faq = [
  {
    q: 'Who is Devendra Chavda?',
    a: 'Devendra Chavda is a Python software engineer from Gujarat, India, who specialises in SIEM and SOAR security automation. He works on Microsoft Sentinel solutions and previously built and supported Splunk SOAR apps at Crest Data.',
  },
  {
    q: 'How much experience does Devendra have?',
    a: 'About 3 years of professional experience, from December 2023 to the present, all at Crest Data: Splunk SOAR from December 2023 to January 2026, then Microsoft Sentinel from January 2026.',
  },
  {
    q: 'What is his Splunk SOAR experience?',
    a: 'He developed, maintained and supported 450+ Splunk SOAR apps, including 190+ officially Splunk-supported apps. The work covered REST API integrations, OAuth 2.0 and certificate-based authentication, bug fixes, app certification across RHEL 8, Oracle Linux 8/9 and Splunk Cloud, and release support.',
  },
  {
    q: 'What does he build in Microsoft Sentinel?',
    a: 'Data connectors (including Codeless Connector Framework), custom and ASIM parsers, analytics rules, playbooks, workbooks and watchlists, using the Log Ingestion API and DCE/DCR. Integrations include Google Threat Intelligence, Google SecOps, Censys, Cyjax, Corelight, Infoblox and Tenable.',
  },
  {
    q: 'Is Devendra open to remote work or contract roles?',
    a: 'Yes. He is looking for fully remote roles that can hire in India: full-time employment, international contractor arrangements, or Employer of Record (EOR). Preferred regions are the United Kingdom, Israel, Europe and worldwide remote companies.',
  },
  {
    q: 'Which roles is he a fit for?',
    a: 'SOAR Engineer, Security Automation Engineer, Splunk SOAR Engineer, Microsoft Sentinel Engineer, SIEM Engineer, Detection Engineer, Security Integration Engineer, and Python security automation or AI security automation roles.',
  },
  {
    q: 'What AI and backend projects has he built?',
    a: 'At Crest Data, as part of teams: Sentinel Component Builder (an AI agent that generates and deploys validated Microsoft Sentinel content) and Switchboard (an MCP tool router built at an internal AI hackathon, about 88% accuracy on a 70-query benchmark). Personal projects: Travel AI Platform (an MCP-based agent using FastAPI, Node.js and multiple LLMs) and Quiquity AI (NSE market-announcement analysis with Celery, Redis, MongoDB and LLaMA). From college: Diamond Book, his first project, a Node.js, Express and MongoDB team project. The company projects are private, so their source code is not published.',
  },
  {
    q: 'Where can I see Devendra’s actual code contributions?',
    a: 'On the open-source work page of this site, which lists merged pull requests by date with links to each one on GitHub: Microsoft Sentinel solutions in the Azure-Sentinel repository and Splunk SOAR connectors in the splunk-soar-connectors organisation.',
  },
  {
    q: 'How can I contact Devendra?',
    a: 'Email chavdadevendra03@gmail.com or message him on LinkedIn at linkedin.com/in/devendra-chavda-950962210. His code is on GitHub at github.com/DevendraChavda.',
  },
];

export const education = {
  school: 'The Maharaja Sayajirao University of Baroda',
  degree: 'B.E. in Computer Science & Engineering',
  period: 'Aug 2020 – Jun 2024',
  place: 'Vadodara, Gujarat, India',
};
