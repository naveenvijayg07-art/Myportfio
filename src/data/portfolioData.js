export const DEVELOPER_PROFILE = {
  name: 'NAVEEN V',
  role: 'SOFTWARE DEVELOPER',
  tagline: 'Building Digital Experiences Beyond Imagination.',
  location: 'Tiruppur, Tamil Nadu, India',
  summary:
    'Full-Stack & ERP Software Developer specializing in high-throughput enterprise web architectures, real-time production tracking workflows, AI-assisted diagnostic pipelines, and high-performance SQL database engineering.',
  coreFocus: [
    'React.js',
    'JavaScript',
    'TypeScript',
    'Node.js',
    'Express.js',
    'Python',
    'SQL',
    'REST APIs',
    'Full Stack Development'
  ],
  socials: {
    github: 'https://github.com/naveenvijayg07-art',
    linkedin: 'https://www.linkedin.com/in/naveen-vijay-b9b9b73aa',
    leetcode: 'https://leetcode.com/u/_naveen_07/',
    email: 'mailto:naveenvijayg07@gmail.com'
  }
};

export const PROJECTS = [
  {
    id: 'garment-erp-nexus',
    title: 'Garment Manufacturing ERP & WIP Command',
    themeColor: '#38bdf8',
    problem:
      'Legacy floor-level garment production tracking suffered from delayed Work-In-Progress (WIP) visibility, manual bundle reconciliation bottlenecks, and slow reporting queries.',
    contribution:
      'Architected responsive WIP status dashboards, QR-based Issue/Receipt scan APIs, and optimized relational SQL procedures using bind variables, PIVOT, and LISTAGG.',
    tech: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'Oracle SQL / PL-SQL', 'MS SQL Server'],
    features: [
      'Real-time cutting, stitching, and finishing WIP telemetry',
      'Sub-second QR barcode bundle scanning & stage validation',
      'Dynamic multi-order aggregation reports with zero table-lock overhead'
    ],
    github: 'https://github.com/naveenvijayg07-art/WebApplication_Garment',
    demo: 'https://github.com/naveenvijayg07-art/WebApplication_Garment'
  },
  {
    id: 'ai-ticket-diagnostic',
    title: 'AI ERP Ticket Analyzer & Solution Engine',
    themeColor: '#60a5fa',
    problem:
      'High-frequency production ERP support tickets required repetitive manual root-cause analysis across database logs and business rules.',
    contribution:
      'Engineered an automated Python diagnostic engine equipped with deterministic safety gates, semantic vector retrieval, and structured remediation workflows.',
    tech: ['Python', 'LangChain', 'Qdrant Vector DB', 'Groq LLM API', 'SQL'],
    features: [
      'Multi-stage safety gates preventing unsafe automated mutations',
      'Semantic similarity matching against historical incident resolutions',
      'Automated root-cause classification and actionable fix generation'
    ],
    github: 'https://github.com/naveenvijayg07-art/ticket-analyzer',
    demo: 'https://github.com/naveenvijayg07-art/ticket-analyzer'
  },
  {
    id: 'ai-voice-quality',
    title: 'AI Voice-Assisted Quality Inspection System',
    themeColor: '#818cf8',
    problem:
      'Quality inspectors on active manufacturing lines had to pause physical garment checks to manually log defect codes into terminals.',
    contribution:
      'Developed a hands-free voice-driven inspection workflow converting spoken defect observations into structured JSON quality records via REST APIs.',
    tech: ['React.js', 'TypeScript', 'Node.js', 'Python', 'REST APIs', 'AI Speech Pipeline'],
    features: [
      'Hands-free voice command capture for real-time defect logging',
      'Automated AQL threshold alerts and instant batch hold triggers',
      'Sanitized, offline-resilient mobile-first operator interface'
    ],
    github: 'https://github.com/naveenvijayg07-art/AiVoiceApp',
    demo: 'https://github.com/naveenvijayg07-art/AiVoiceApp'
  },
  {
    id: 'nl-sql-command',
    title: 'Natural Language to SQL Intelligence Chatbot',
    themeColor: '#22d3ee',
    problem:
      'Non-technical operations managers depended on engineering teams to write custom SQL queries for ad-hoc inventory and order metrics.',
    contribution:
      'Built a conversational analytics interface translating natural English prompts into validated, read-only SQL queries executed securely against relational schemas.',
    tech: ['Python', 'SQLAlchemy', 'LangChain', 'Llama-3.1', 'MySQL', 'REST APIs'],
    features: [
      'Schema-aware prompt grounding for accurate table joins',
      'Strict read-only query sanitization and execution guardrails',
      'Instant tabular data formatting and summary insights'
    ],
    github: 'https://github.com/naveenvijayg07-art',
    demo: 'https://github.com/naveenvijayg07-art'
  }
];

export const EXPERIENCE_TIMELINE = [
  {
    period: 'SEP 2026 — PRESENT',
    role: 'ERP & Full-Stack Software Developer',
    company: 'AKR Industries Pvt Ltd',
    location: 'Tiruppur, India',
    description:
      'Engineering and maintaining mission-critical enterprise ERP modules powering daily manufacturing floor operations.',
    achievements: [
      'Developed full-stack ERP modules using React.js and MS SQL Server (T-SQL)',
      'Diagnosed and resolved high-priority production database deadlocks and runtime bugs',
      'Delivered automated Purchase Order & PDF reporting tools integrated directly into floor workflows'
    ]
  },
  {
    period: 'APR 2026 — AUG 2026',
    role: 'Software Developer (ERP Systems)',
    company: 'SKS Softwares',
    location: 'Tiruppur, India',
    description:
      'Built end-to-end garment manufacturing ERP screens and barcode-driven shop-floor tracking systems.',
    achievements: [
      'Architected React, TypeScript & Vite production and WIP status reporting interfaces',
      'Built Node.js / Express REST APIs for QR-based Issue, Receipt, and Scan workflows',
      'Optimized complex Oracle SQL & PL/SQL procedures using bind variables, PIVOT, and LISTAGG'
    ]
  },
  {
    period: '2024 — 2025',
    role: 'AI, Data Science & ML Specialization',
    company: 'Altalya Solution & B.E. ECE (Hindusthan Institute of Technology)',
    location: 'Coimbatore, India',
    description:
      'Completed Bachelor of Engineering in Electronics & Communication Engineering alongside intensive applied AI & full-stack engineering.',
    achievements: [
      'Engineered RAG pipelines, vector search prototypes (Qdrant), and predictive regression models in Python',
      'Mastered Linux (WSL), Git workflows, and relational database design across MySQL, Oracle, and SQL Server'
    ]
  }
];

export const SKILLS_ECOSYSTEM = [
  { name: 'React.js', category: 'Frontend', level: 94, color: '#38bdf8', orbit: 1 },
  { name: 'TypeScript', category: 'Language', level: 90, color: '#60a5fa', orbit: 1 },
  { name: 'JavaScript', category: 'Language', level: 95, color: '#818cf8', orbit: 1 },
  { name: 'Node.js', category: 'Backend', level: 92, color: '#22d3ee', orbit: 1 },
  { name: 'Express.js', category: 'Backend', level: 90, color: '#38bdf8', orbit: 2 },
  { name: 'Python', category: 'Language', level: 91, color: '#60a5fa', orbit: 2 },
  { name: 'SQL (MSSQL/Oracle/MySQL)', category: 'Database', level: 94, color: '#818cf8', orbit: 2 },
  { name: 'REST APIs', category: 'Architecture', level: 93, color: '#22d3ee', orbit: 2 },
  { name: 'Full Stack Dev', category: 'System Design', level: 92, color: '#38bdf8', orbit: 3 },
  { name: 'LangChain & Qdrant', category: 'AI Engineering', level: 86, color: '#60a5fa', orbit: 3 },
  { name: 'Git & Linux (WSL)', category: 'DevOps / Tools', level: 88, color: '#818cf8', orbit: 3 },
  { name: 'Three.js / WebGL', category: '3D Graphics', level: 84, color: '#22d3ee', orbit: 3 }
];