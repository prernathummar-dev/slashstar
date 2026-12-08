export const COMPANY_INFO = {
  name: 'Slash Star',
  tagline: "Building What's Next.",
  altHeadline: 'Your Vision. Our Innovation. Limitless Possibilities.',
  footerTagline: 'Engineering the Future. Empowering Businesses.',
  founded: 2017,
  website: 'https://slashstar.co/',
  email: 'info@slashstar.co',
  socials: {
    linkedin: 'https://www.linkedin.com/company/slashstar',
    behance: 'https://www.behance.net/slashstar',
    youtube: 'https://www.youtube.com/@slashstarco',
  },
  offices: [
    {
      region: 'United States Office',
      city: 'Groton, Connecticut',
      address: '360 Route 12, Groton, CT 06340, USA',
      phone: '+1 (309) 751-4105',
      telHref: 'tel:+13097514105',
      timezone: 'EST / EDT',
    },
    {
      region: 'India Engineering Hub',
      city: 'Surat, Gujarat',
      address: '3002, Silver Business Point, Uttran, Surat, GJ 394105, India',
      phone: '+91 88662 83983',
      telHref: 'tel:+918866283983',
      timezone: 'IST',
    },
  ],
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export const STATS = [
  {
    value: 8,
    suffix: '+',
    label: 'Years of Experience',
    detail: 'Engineering digital products since 2017',
  },
  {
    value: 110,
    suffix: '+',
    label: 'Digital Solutions Delivered',
    detail: 'Across web, mobile, AI, and cloud platforms',
  },
  {
    value: 12,
    suffix: '+',
    label: 'Industries Served',
    detail: 'From high-growth startups to enterprise retail',
  },
  {
    value: 92,
    suffix: '%',
    label: 'Client Retention Rate',
    detail: 'Long-term product partnerships built on trust',
  },
]

export const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Innovation First',
    description:
      'We embrace modern technologies to solve real business challenges.',
  },
  {
    number: '02',
    title: 'Human-Centered Design',
    description:
      'We create digital experiences that put people and usability first.',
  },
  {
    number: '03',
    title: 'Engineering Excellence',
    description:
      'We develop scalable, secure, and reliable technology solutions.',
  },
]

export const SERVICES = [
  {
    id: 'product-design',
    number: '01',
    title: 'Product Design',
    projectTypeValue: 'Product Design',
    shortDesc:
      'Research-backed interfaces, cohesive brand identities, and high-converting digital product systems crafted in Figma.',
    iconKey: 'design',
    accent: '#21C6D8',
    items: [
      'UI/UX Design',
      'Product Strategy',
      'Logo & Branding',
      'Web Application Design',
      'Mobile Application Design',
    ],
    deliverables: [
      'Interactive clickable Figma prototypes',
      'Scalable component & token design systems',
      'User journey mapping & usability validation',
    ],
  },
  {
    id: 'mobile-development',
    number: '02',
    title: 'Mobile Development',
    projectTypeValue: 'Mobile Application',
    shortDesc:
      'High-frame-rate native and cross-platform apps engineered for iOS, Android, IoT hardware, and BLE ecosystems.',
    iconKey: 'mobile',
    accent: '#5146E5',
    items: [
      'iOS Development',
      'Android Development',
      'Flutter Development',
      'Cross-Platform Applications',
      'Mobile App Optimization',
    ],
    deliverables: [
      'App Store & Google Play release pipelines',
      'Low-latency BLE & IoT hardware synchronization',
      'Offline-first architecture & performance tuning',
    ],
  },
  {
    id: 'web-development',
    number: '03',
    title: 'Web Development',
    projectTypeValue: 'Web Development',
    shortDesc:
      'Resilient, fast-loading web applications and enterprise commerce platforms built on modern JavaScript frameworks.',
    iconKey: 'web',
    accent: '#21C6D8',
    items: [
      'Custom Web Applications',
      'React Development',
      'Angular Development',
      'Vue Development',
      'E-commerce Development',
      'Responsive Web Design',
    ],
    deliverables: [
      'SSR / SPA architectures optimized for Core Web Vitals',
      'Accessible WCAG-aligned component libraries',
      'Multi-region CDN & storefront integrations',
    ],
  },
  {
    id: 'backend-development',
    number: '04',
    title: 'Backend Development',
    projectTypeValue: 'Web Development',
    shortDesc:
      'High-concurrency APIs, resilient data pipelines, and zero-trust cloud infrastructure engineered to scale cleanly.',
    iconKey: 'backend',
    accent: '#5146E5',
    items: [
      'API Development',
      'Database Architecture',
      'Node.js Development',
      'Python Development',
      'Cloud Infrastructure',
      'Secure Backend Systems',
    ],
    deliverables: [
      'REST & GraphQL microservices with automated testing',
      'AWS & Microsoft Azure containerized deployments',
      'Role-based access control & encrypted data layers',
    ],
  },
  {
    id: 'blockchain-development',
    number: '05',
    title: 'Blockchain Development',
    projectTypeValue: 'Blockchain',
    shortDesc:
      'Auditable smart contracts, decentralized applications, and Web3 ecosystems designed for security and transparency.',
    iconKey: 'blockchain',
    accent: '#21C6D8',
    items: [
      'Smart Contracts',
      'Decentralized Applications',
      'Blockchain Integration',
      'Web3 Solutions',
    ],
    deliverables: [
      'Solidity smart contracts on Ethereum & Polygon',
      'Wallet onboarding & gas-optimized transaction flows',
      'On-chain indexing & hybrid Web2/Web3 APIs',
    ],
  },
  {
    id: 'ai-development',
    number: '06',
    title: 'AI Development',
    projectTypeValue: 'AI Development',
    shortDesc:
      'Production-ready AI copilots, intelligent workflow automation, and custom ML integrations tailored to your domain.',
    iconKey: 'ai',
    accent: '#5146E5',
    items: [
      'AI-Powered Applications',
      'Intelligent Automation',
      'AI Chatbots',
      'Machine Learning Solutions',
      'AI Integrations',
    ],
    deliverables: [
      'OpenAI & Gemini multi-model orchestration & RAG',
      'Domain-grounded conversational assistants',
      'Evaluation guardrails, telemetry & latency tuning',
    ],
  },
]

export const INDUSTRIES = [
  {
    name: 'Healthcare',
    icon: 'HeartPulse',
    tag: 'HIPAA-Ready Workflows',
    description: 'Telehealth portals, patient engagement apps, and clinical data dashboards.',
  },
  {
    name: 'Fintech',
    icon: 'Landmark',
    tag: 'High-Trust Ledger',
    description: 'Digital banking experiences, payment rails, and real-time portfolio analytics.',
  },
  {
    name: 'E-commerce',
    icon: 'ShoppingBag',
    tag: 'Omnichannel Scale',
    description: 'High-throughput digital catalogs, custom checkouts, and inventory sync.',
  },
  {
    name: 'Real Estate',
    icon: 'Building2',
    tag: 'Spatial Discovery',
    description: 'Interactive property marketplaces, virtual tours, and broker CRMs.',
  },
  {
    name: 'Education',
    icon: 'GraduationCap',
    tag: 'Adaptive Learning',
    description: 'Interactive LMS platforms, live cohort tools, and AI study companions.',
  },
  {
    name: 'Sports',
    icon: 'Trophy',
    tag: 'Live Telemetry',
    description: 'Fan engagement apps, match analytics, and athlete performance tracking.',
  },
  {
    name: 'Logistics',
    icon: 'Truck',
    tag: 'Route Intelligence',
    description: 'Fleet visibility dashboards, dispatch automation, and warehouse scanning.',
  },
  {
    name: 'Travel',
    icon: 'Compass',
    tag: 'Seamless Booking',
    description: 'Dynamic itinerary engines, hospitality portals, and mobile concierge apps.',
  },
  {
    name: 'Fitness',
    icon: 'Activity',
    tag: 'BLE & Wearables',
    description: 'Connected coaching platforms, sensor sync, and personalized training apps.',
  },
  {
    name: 'Entertainment',
    icon: 'Film',
    tag: 'Streaming & Creator',
    description: 'Interactive media platforms, gaming communities, and creator monetization.',
  },
  {
    name: 'Social Networking',
    icon: 'Users',
    tag: 'Real-Time Feeds',
    description: 'Community-driven mobile apps with live messaging and moderation tools.',
  },
  {
    name: 'Aviation',
    icon: 'Plane',
    tag: 'Mission Precision',
    description: 'Flight operations tooling, maintenance logs, and crew scheduling systems.',
  },
  {
    name: 'Automotive / Electric Vehicles',
    icon: 'Zap',
    tag: 'Connected Mobility',
    description: 'EV charging networks, companion vehicle apps, and telematics dashboards.',
  },
  {
    name: 'Business Applications',
    icon: 'Briefcase',
    tag: 'Enterprise SaaS',
    description: 'Custom ERP modules, AI workflow copilots, and internal operations suites.',
  },
]

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Expertise and Experience',
    description:
      'Over eight years of delivering production web, mobile, cloud, and AI products for startups and enterprise teams.',
    icon: 'Award',
    code: 'EXP-01',
  },
  {
    title: 'Tailored Solutions',
    description:
      'Every architecture, workflow, and interface is engineered around your business model rather than rigid templates.',
    icon: 'Sliders',
    code: 'ARC-02',
  },
  {
    title: 'Transparent Communication',
    description:
      'Dedicated US and India alignment with structured sprint demos, clear milestones, and proactive technical updates.',
    icon: 'MessageSquareCheck',
    code: 'COM-03',
  },
  {
    title: 'Cutting-Edge Technologies',
    description:
      'Modern stacks spanning React, Flutter, Node.js, Python, cloud-native DevOps, Web3, and applied generative AI.',
    icon: 'Cpu',
    code: 'TEC-04',
  },
  {
    title: 'Scalability and Security',
    description:
      'Built from day one with modular microservices, encrypted data flows, and resilient cloud deployment standards.',
    icon: 'ShieldCheck',
    code: 'SEC-05',
  },
  {
    title: 'Timely Delivery',
    description:
      'Disciplined agile execution that turns ambitious roadmaps into reliable production launches on schedule.',
    icon: 'Clock',
    code: 'DLV-06',
  },
]

export const CASE_STUDY_CATEGORIES = [
  'All',
  'Web Applications',
  'Mobile Applications',
  'AI Solutions',
  'Product Design',
  'Blockchain Projects',
]

export const CASE_STUDIES = [
  {
    slug: 'enterprise-retail-digital-catalog',
    title: 'Enterprise Retail Digital Catalog & Workflow Suite',
    client: 'The Home Depot (Enterprise Retail Reference)',
    category: 'Web Applications',
    isConceptDemo: false,
    badge: 'Verified Portfolio Scope',
    tagline:
      'High-throughput digital catalog architecture and responsive web workflows engineered for large-scale retail operations.',
    summary:
      'Built optimized digital catalog experiences, modular front-end component architecture, and streamlined product discovery workflows designed to handle enterprise-scale inventory complexity.',
    challenge:
      'Enterprise retail operations require ultra-responsive catalog navigation across massive SKU trees, strict UI consistency, and frictionless handoffs between product teams and engineering.',
    solution:
      'Engineered a component-driven web framework with fast state synchronization, responsive layout grids, and modernized UI/UX workflows tailored to high-volume retail merchandising.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Responsive Web', 'UI/UX Systems'],
    visualTheme: 'indigo',
    mockupType: 'desktop',
    highlights: [
      'Modular frontend architecture supporting high-SKU catalog discovery',
      'Streamlined merchandising and responsive storefront workflows',
      'Enterprise-grade accessibility and cross-browser stability',
    ],
  },
  {
    slug: 'nilo-gg-gaming-ecosystem',
    title: 'Nilo.gg — Competitive Gaming & Creator Platform',
    client: 'Nilo.gg (Verified Client Engagement)',
    category: 'Web Applications',
    isConceptDemo: false,
    badge: 'Verified Client Work',
    tagline:
      'Interactive web platform and modern product design engineered for competitive gaming communities and creators.',
    summary:
      'Partnered with Nilo.gg to design and engineer a responsive digital platform built for real-time community engagement, tournament discovery, and seamless creator onboarding.',
    challenge:
      'Gaming audiences expect instantaneous interface responsiveness, bold visual hierarchy, and frictionless mobile-to-desktop continuity.',
    solution:
      'Delivered a unified product design system alongside scalable full-stack web engineering optimized for low-latency interaction and community growth.',
    technologies: ['React', 'Node.js', 'Figma', 'REST APIs', 'Cloud Hosting'],
    visualTheme: 'cyan',
    mockupType: 'desktop',
    highlights: [
      'Real-time community & tournament interface architecture',
      'Custom dark-mode product design language built for high engagement',
      'Scalable backend services supporting concurrent user flows',
    ],
  },
  {
    slug: 'nine-peace-mobile-commerce',
    title: 'Nine Peace Co. Ltd. — Connected Mobile Experience',
    client: 'Nine Peace Co. Ltd. (Verified Client Engagement)',
    category: 'Mobile Applications',
    isConceptDemo: false,
    badge: 'Verified Client Work',
    tagline:
      'Cross-platform mobile application engineered for fluid performance, intuitive navigation, and reliable cloud sync.',
    summary:
      'Designed and built a customer-centric mobile experience for Nine Peace Co. Ltd., unifying native-feeling UI interactions with resilient backend API integrations.',
    challenge:
      'Delivering consistent performance and visual polish across both iOS and Android devices while maintaining rapid iteration velocity.',
    solution:
      'Implemented a clean cross-platform mobile architecture with modular state management, smooth micro-interactions, and automated release pipelines.',
    technologies: ['Flutter', 'iOS', 'Android', 'Node.js', 'Cloud APIs'],
    visualTheme: 'indigo',
    mockupType: 'mobile',
    highlights: [
      'Unified iOS & Android codebase with native-grade responsiveness',
      'Streamlined onboarding and gesture-friendly product navigation',
      'Resilient API synchronization with structured error recovery',
    ],
  },
  {
    slug: 'aether-ai-enterprise-copilot',
    title: 'AetherAI — Autonomous Operations Copilot',
    client: 'Slash Star R&D Lab',
    category: 'AI Solutions',
    isConceptDemo: true,
    badge: 'Concept Demonstration',
    tagline:
      'Multi-model AI orchestration interface connecting enterprise knowledge bases, automated triage, and live telemetry.',
    summary:
      'A concept demonstration showcasing how Slash Star designs and engineers domain-grounded AI copilots using OpenAI, Gemini, and retrieval-augmented pipelines with human-in-the-loop controls.',
    challenge:
      'Enterprise teams struggle with fragmented SaaS tools and generic chatbots that lack citation traceability, governance, and workflow execution.',
    solution:
      'Architected a dual-pane AI workspace featuring streaming synthesis, source verification drawers, automated ticket routing, and role-based guardrail telemetry.',
    technologies: ['OpenAI', 'Gemini', 'Python', 'React', 'AWS'],
    visualTheme: 'cyan',
    mockupType: 'ai',
    highlights: [
      'Multi-provider LLM routing with grounded citation verification',
      'Automated workflow triggers across CRM and ticketing APIs',
      'Real-time token, latency, and confidence observability panel',
    ],
  },
  {
    slug: 'nexuspay-fintech-design-system',
    title: 'NexusPay — Treasury & Cross-Border Design System',
    client: 'Slash Star Design Studio',
    category: 'Product Design',
    isConceptDemo: true,
    badge: 'Concept Demonstration',
    tagline:
      'End-to-end financial product strategy, multi-currency UX architecture, and tokenized Figma component library.',
    summary:
      'A concept demonstration illustrating our Product Design methodology for B2B fintech teams—turning complex multi-currency treasury approvals into calm, auditable interfaces.',
    challenge:
      'Financial controllers need instant clarity on FX exposure, approval chains, and settlement statuses without cognitive overload.',
    solution:
      'Crafted a WCAG-compliant design system with semantic color tokens, zero-ambiguity data tables, and responsive approval flows across desktop and mobile.',
    technologies: ['Figma', 'Product Strategy', 'Design Systems', 'Adobe Creative Suite'],
    visualTheme: 'indigo',
    mockupType: 'design',
    highlights: [
      'Tokenized multi-surface UI kit covering 60+ financial components',
      'Interactive clickable prototypes validated for rapid engineering handoff',
      'Accessible typography hierarchy engineered for dense numerical data',
    ],
  },
  {
    slug: 'verichain-web3-vault',
    title: 'VeriChain — Institutional Smart Contract Portal',
    client: 'Slash Star Web3 Lab',
    category: 'Blockchain Projects',
    isConceptDemo: true,
    badge: 'Concept Demonstration',
    tagline:
      'Decentralized asset verification and multi-signature governance portal built on Ethereum and Polygon.',
    summary:
      'A concept demonstration presenting Slash Star’s Web3 engineering approach: combining audited Solidity smart contract patterns with approachable, Web2-grade user onboarding.',
    challenge:
      'Web3 applications frequently alienate enterprise stakeholders through opaque transaction states and complex wallet interactions.',
    solution:
      'Designed an institutional-grade governance dashboard with human-readable transaction previews, multi-sig signing queues, and real-time on-chain audit trails.',
    technologies: ['Solidity', 'Ethereum', 'Polygon', 'React', 'Node.js'],
    visualTheme: 'cyan',
    mockupType: 'blockchain',
    highlights: [
      'Gas-optimized Polygon & Ethereum smart contract architecture',
      'Multi-signature approval state machine with clear audit logs',
      'Hybrid Web2/Web3 indexing layer for instant dashboard queries',
    ],
  },
]

export const TECH_STACK_CATEGORIES = [
  {
    id: 'all',
    label: 'All Technologies',
  },
  {
    id: 'frontend',
    label: 'Frontend',
  },
  {
    id: 'mobile',
    label: 'Mobile',
  },
  {
    id: 'backend',
    label: 'Backend',
  },
  {
    id: 'cloud',
    label: 'Cloud',
  },
  {
    id: 'ai',
    label: 'AI',
  },
  {
    id: 'blockchain',
    label: 'Blockchain',
  },
  {
    id: 'design',
    label: 'Design',
  },
]

export const TECHNOLOGIES = [
  { name: 'React', category: 'frontend', role: 'Interactive Web UI & SPAs', badge: 'FE' },
  { name: 'Angular', category: 'frontend', role: 'Enterprise Web Architecture', badge: 'FE' },
  { name: 'Vue.js', category: 'frontend', role: 'Progressive Web Interfaces', badge: 'FE' },
  { name: 'Flutter', category: 'mobile', role: 'Cross-Platform Native Speed', badge: 'MOB' },
  { name: 'Android', category: 'mobile', role: 'Native Kotlin & BLE Hardware', badge: 'MOB' },
  { name: 'iOS', category: 'mobile', role: 'Native Swift Mobile Apps', badge: 'MOB' },
  { name: 'Node.js', category: 'backend', role: 'Event-Driven Microservices', badge: 'API' },
  { name: 'Java', category: 'backend', role: 'High-Throughput Enterprise Core', badge: 'API' },
  { name: 'Python', category: 'backend', role: 'APIs, Data & ML Pipelines', badge: 'API' },
  { name: 'AWS', category: 'cloud', role: 'Elastic Cloud Infrastructure', badge: 'CLD' },
  { name: 'Microsoft Azure', category: 'cloud', role: 'Enterprise Cloud & Identity', badge: 'CLD' },
  { name: 'OpenAI', category: 'ai', role: 'LLM Reasoning & Copilots', badge: 'AI' },
  { name: 'Gemini', category: 'ai', role: 'Multimodal AI Systems', badge: 'AI' },
  { name: 'AI Frameworks', category: 'ai', role: 'RAG, Agents & ML Workflows', badge: 'AI' },
  { name: 'Ethereum', category: 'blockchain', role: 'Decentralized Ledger & dApps', badge: 'WEB3' },
  { name: 'Polygon', category: 'blockchain', role: 'Scalable L2 Web3 Networks', badge: 'WEB3' },
  { name: 'Solidity', category: 'blockchain', role: 'Auditable Smart Contracts', badge: 'WEB3' },
  { name: 'Figma', category: 'design', role: 'Collaborative Product Systems', badge: 'UX' },
  { name: 'Adobe Creative Suite', category: 'design', role: 'Brand & Visual Craft', badge: 'UX' },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: "Understand the client's vision, goals, and challenges.",
    detail: 'Stakeholder workshops, user research, and opportunity mapping.',
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'Define product requirements and technical architecture.',
    detail: 'System blueprints, stack selection, and milestone roadmaps.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Create intuitive and engaging user experiences.',
    detail: 'Wireframes, design systems, and interactive prototypes.',
  },
  {
    step: '04',
    title: 'Develop',
    description: 'Build scalable, secure, and high-performance solutions.',
    detail: 'Agile sprints, clean code reviews, and automated CI/CD.',
  },
  {
    step: '05',
    title: 'Launch',
    description: 'Test, deploy, and deliver the finished product.',
    detail: 'QA hardening, store & cloud release, and zero-downtime rollout.',
  },
  {
    step: '06',
    title: 'Evolve',
    description: 'Provide ongoing improvements and technical support.',
    detail: 'Telemetry insights, AI enhancements, and long-term scaling.',
  },
]

export const TESTIMONIALS = [
  {
    id: 'clutch-ceo-verified',
    quote:
      'The team delivered a super functional product, within an impressive timeframe, that has stood the test of time through the growth of our user base.',
    author: 'Chief Executive Officer',
    designation: 'Verified Client Review via Clutch / Offshore.dev',
    platform: 'Clutch Verified',
    rating: '5.0 / 5.0',
    focus: 'Full-Cycle Product Engineering & Scalability',
  },
  {
    id: 'clutch-delivery-summary',
    quote:
      'Clients consistently highlight Slash Star for transparent project management, continuous communication, proactive handling of deployment hurdles, and clean technical execution in cross-platform mobile and UI/UX.',
    author: 'Clutch B2B Review Consensus',
    designation: 'Verified Client Ratings Summary (Clutch.co)',
    platform: 'Clutch 5.0 Rated',
    rating: '5.0 / 5.0',
    focus: 'Mobile Development, APIs & UI/UX Design',
  },
  {
    id: 'directory-alignment-summary',
    quote:
      'Verified directory feedback underscores realistic commercial proposals, disciplined adherence to delivery timelines, and mature engineering collaboration without unexpected friction.',
    author: 'AppDevelopmentCompanies Profile',
    designation: 'Independent B2B Directory Aggregate Review',
    platform: 'Verified Directory',
    rating: '4.7 / 5.0',
    focus: 'Web, Blockchain & Cloud Architecture',
  },
]

export const PROJECT_TYPES = [
  'Mobile Application',
  'Web Development',
  'AI Development',
  'Product Design',
  'Blockchain',
  'Other',
]

export const BUDGET_RANGES = [
  '$15,000 – $30,000',
  '$30,000 – $75,000',
  '$75,000 – $150,000',
  '$150,000+',
  'Let’s Discuss Scope',
]
