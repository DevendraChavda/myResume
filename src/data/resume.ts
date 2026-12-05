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
      'Use AI-assisted development and reusable Claude skills for requirement analysis, debugging, pipeline errors and PR review.',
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
    tag: 'Team project · Open source',
    description:
      'Full-stack app for employee records by diamond type with salary calculation from polished diamonds. Backend developer on the team: MVC structure, routes, controllers, CRUD and Passport authentication.',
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

export const education = {
  school: 'The Maharaja Sayajirao University of Baroda',
  degree: 'B.E. in Computer Science & Engineering',
  period: 'Aug 2020 – Jun 2024',
  place: 'Vadodara, Gujarat, India',
};
