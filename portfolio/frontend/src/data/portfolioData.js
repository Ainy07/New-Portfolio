export const PROFILE = {
  name: "Ainy Gupta",
  role: "Backend & AI Engineer",
  tagline: "Building Scalable Backend Systems & Intelligent AI Applications.",
  experienceBadge: "2.4+ Years of Professional Experience",
  location: "Jaipur, India",
  hometown: "Satna, MP",
  phone: "+91 7566248929",
  email: "ainygupta00@gmail.com",
  linkedin: "https://www.linkedin.com/in/ainy-gupta-882917242/",
  github: "https://github.com/ainy07",
  resumeUrl:
    // "https://drive.google.com/file/d/1OpdUnM_JSTfUuYS2k_gJaF42OoOQrYhq/view?usp=sharing",
    "https://drive.google.com/file/d/1xVIt37MWyU_RymGeJEeTaKeyL-VJebJ4/view?usp=drive_link",

  photo: "/profile.jpeg",
  heroHighlights: [
    "2.4+ Years of Professional Experience",
    "Backend Engineering",
    "Generative AI & LLM Applications",
    "RAG & Agentic AI",
    "Cloud & Scalable Systems",
  ],
};

export const ABOUT = {
  summary:
    "I am a Backend & AI Engineer with 2.4+ years of professional experience building scalable backend systems, secure APIs, and AI-powered applications. My experience includes Python, FastAPI, Django, REST APIs, PostgreSQL, Redis, AWS, LLMs, RAG, AI Agents, and vector databases.",
  secondarySummary:
    "I focus on designing clean, production-grade architectures—optimizing API performance by up to 80–83% with Redis caching, implementing robust authentication and role-based access control, and engineering observable RAG pipelines and agentic AI workflows.",
  highlights: [
    {
      metric: "80–83%",
      label: "API Performance Boost",
      detail: "Optimized REST APIs using Redis caching, async processing, and query tuning.",
    },
    {
      metric: "40%",
      label: "Efficiency Improvement",
      detail: "Delivered reusable DRF APIs with 25% error reduction across Agile teams.",
    },
    {
      metric: "2.4+ Yrs",
      label: "Production Experience",
      detail: "Shipping scalable Python backends, cloud deployments, and LLM applications.",
    },
    {
      metric: "End-to-End",
      label: "Backend & AI Delivery",
      detail: "From FastAPI & PostgreSQL microservices to RAGAS-evaluated AI agents.",
    },
  ],
  areasOfExpertise: [
    {
      title: "Scalable Backend Architecture",
      description:
        "Designing modular REST APIs and microservices with FastAPI, Django, DRF, SQLAlchemy, JWT/RBAC, and async background processing.",
    },
    {
      title: "Generative AI & Agentic Systems",
      description:
        "Building LLM applications, RAG & Agentic RAG pipelines, tool calling, MCP workflows, and AI guardrails with LangChain and LangGraph.",
    },
    {
      title: "Vector Search & Data Modeling",
      description:
        "Architecting hybrid retrieval using PostgreSQL, pgvector, Neo4j graph databases, Redis caching, and semantic search.",
    },
    {
      title: "LLMOps, Cloud & Observability",
      description:
        "Evaluating RAG quality with RAGAS, tracing with Langfuse and Logfire, and deploying containerized services on AWS with Docker & CI/CD.",
    },
  ],
  technicalInterests: [
    "Agentic AI and LLM applications",
    "RAG systems and vector search",
    "LLM evaluation and observability",
    "Scalable backend architecture and system design on AWS",
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "APIs, security, architecture & async systems",
    skills: [
      "Python",
      "Django",
      "FastAPI",
      "Flask",
      "DRF",
      "REST APIs",
      "SQLAlchemy",
      "Microservices",
      "System Design",
      "API Optimization",
      "API Security",
      "JWT",
      "RBAC",
      "Asynchronous Programming",
      "Background Processing",
    ],
  },
  {
    id: "ai-genai",
    title: "AI & Generative AI",
    subtitle: "LLMs, agentic workflows, RAG & document intelligence",
    skills: [
      "LLMs",
      "GPT Models",
      "Generative AI",
      "Prompt Engineering",
      "Advanced Prompt Engineering",
      "Embeddings",
      "RAG",
      "Agentic RAG",
      "Agentic AI",
      "AI Agents",
      "Tool Calling",
      "MCP",
      "AI Guardrails",
      "Document Intelligence",
      "AI-powered Document Processing",
    ],
  },
  {
    id: "databases",
    title: "Databases & Vector Search",
    subtitle: "Relational, NoSQL, graph & semantic retrieval",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Neo4j",
      "pgvector",
      "Redis",
      "Vector Databases",
      "SQL",
      "Semantic Search",
      "Vector Storage",
      "Database Schema Design",
    ],
  },
  {
    id: "ai-frameworks",
    title: "AI Frameworks & Libraries",
    subtitle: "Orchestration, embeddings & batch pipelines",
    skills: [
      "LangChain",
      "LangGraph",
      "Sentence Transformers",
      "Batch Processing",
    ],
  },
  {
    id: "llmops",
    title: "LLMOps & Observability",
    subtitle: "Evaluation, tracing, monitoring & prompt tracking",
    skills: [
      "Langfuse",
      "RAGAS",
      "Logfire",
      "Grafana",
      "LLM Observability",
      "LLM Evaluation",
      "RAG Evaluation",
      "AI Application Monitoring",
      "Prompt Tracking",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    subtitle: "Infrastructure, containers & automated delivery",
    skills: [
      "AWS EC2",
      "AWS S3",
      "AWS Infrastructure",
      "Docker",
      "Redis",
      "CI/CD",
      "GitHub Actions",
      "Cloud Deployment",
      "Production Deployment",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Modern web interfaces & client integration",
    skills: ["React.js", "JavaScript", "HTML", "CSS"],
  },
];

export const EXPLORED_TECHNOLOGIES = {
  title: "Explored Technologies",
  subtitle: "Hands-on exploration & prototyping tools",
  skills: ["Docling", "FAISS", "Streamlit"],
};

export const EXPERIENCES = [
  {
    role: "Backend & AI Engineer",
    company: "Code1 Tech Systems",
    location: "Jaipur",
    duration: "Jul 2026 – Present",
    current: true,
    achievements: ["AI Hiring Platform", "RAG & Agentic AI", "AWS + FastAPI"],
    responsibilities: [
      "Working on an AI-powered hiring platform for clients and vendors covering CV & JD parsing, AI scoring, candidate-job matching and AI bot interviews.",
      "Building backend services and APIs with FastAPI and PostgreSQL, deployed on AWS.",
      "Developing AI agents / agentic AI workflows and RAG pipelines using LLMs and vector databases.",
      "Using the Neo4j graph database and vector databases for the platform's AI features.",
      "Evaluating RAG quality with RAGAS and tracing/monitoring LLM applications with Langfuse and Logfire.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Medinatal Healthcare Private Limited (Surginatal)",
    location: "Jaipur",
    duration: "Sep 2024 – Jun 2026",
    current: false,
    achievements: ["80–83% API Performance Improvement", "Microservices & RBAC", "GitHub Actions CI/CD"],
    responsibilities: [
      "Designed scalable, high-performance backend systems using microservices and system design principles.",
      "Developed and optimized REST APIs using Django, FastAPI and Redis, improving performance by 80-83%.",
      "Integrated Firebase for real-time notifications, authentication, SMS alerts and seamless order tracking.",
      "Implemented DRF authentication, role-based permissions and multi-vendor access control mechanisms.",
      "Documented APIs using Swagger/OpenAPI for clear endpoint specifications.",
      "Automated CI/CD pipelines using GitHub Actions and built dashboards using Pandas and Matplotlib.",
    ],
  },
  {
    role: "Python Developer (Intern)",
    company: "Tech Alpha",
    location: "Bengaluru (Remote)",
    duration: "Mar 2024 – Aug 2024",
    current: false,
    achievements: ["Core Python", "Clean Code & Debugging"],
    responsibilities: [
      "Completed assigned Python tasks and mini-projects, applying core programming concepts in practice.",
      "Wrote clean, working code and improved it based on feedback.",
      "Built a strong foundation in Python, debugging and problem-solving, later applied to backend development.",
    ],
  },
  {
    role: "Associate Software Developer",
    company: "Things Ally Private Limited",
    location: "Indore",
    duration: "Jun 2023 – Sep 2023",
    current: false,
    achievements: ["OAuth2 Onboarding", "Dynamic AJAX UI"],
    responsibilities: [
      "Integrated Google & Facebook OAuth2 (Django-allauth) to streamline user onboarding.",
      "Built dynamic frontend features using AJAX, HTML/CSS and Bootstrap (live search, cart updates).",
    ],
  },
  {
    role: "Python Developer (Intern)",
    company: "Affimintus Technologies",
    location: "Indore",
    duration: "Nov 2022 – May 2023",
    current: false,
    achievements: ["40% Efficiency Improvement", "25% Error Reduction", "10+ REST APIs"],
    responsibilities: [
      "Developed 10+ REST APIs using Django and DRF, improving efficiency by 40% and reducing errors by 25%.",
      "Implemented JWT authentication, role-based access and optimized Django ORM with MySQL/PostgreSQL.",
      "Built reusable serializers, viewsets and CBVs, collaborating in Agile teams with Git-based version control.",
    ],
  },
];

export const PROFESSIONAL_AI_WORK = [
  {
    title: "CV & JD Parsing & Document Intelligence",
    category: "Document AI",
    problem:
      "Unstructured resumes and job descriptions across diverse formats make manual screening slow and inconsistent.",
    solution:
      "Built automated parsing and structured extraction pipelines that normalize candidate profiles and job requirements for downstream matching.",
    technologies: ["Python", "FastAPI", "LLMs", "Prompt Engineering", "PostgreSQL"],
    highlights: [
      "Structured extraction for multi-format resumes and job descriptions",
      "Schema-validated backend APIs for client and vendor workflows",
    ],
  },
  {
    title: "AI-Powered Candidate-Job Matching & Scoring",
    category: "Vector Search & Knowledge Graph",
    problem:
      "Keyword-only search misses semantic relevance and contextual skill relationships between candidates and roles.",
    solution:
      "Combined vector similarity search with Neo4j graph relationships to power semantic candidate-job matching and AI scoring.",
    technologies: ["Vector Databases", "pgvector", "Neo4j", "Embeddings", "Semantic Search"],
    highlights: [
      "Semantic matching across skills, experience, and domain context",
      "Graph-backed entity relationships integrated with FastAPI services",
    ],
  },
  {
    title: "RAG Pipelines, AI Agents & Bot Interviews",
    category: "Agentic AI & LLMOps",
    problem:
      "Production LLM workflows require grounded retrieval, reliable multi-step orchestration, and continuous quality monitoring.",
    solution:
      "Engineered agentic AI workflows and RAG pipelines with automated RAGAS evaluation and end-to-end observability via Langfuse and Logfire.",
    technologies: ["LangChain", "LangGraph", "AI Agents", "RAGAS", "Langfuse", "Logfire", "AWS"],
    highlights: [
      "Agentic workflows supporting AI bot interviews and multi-step reasoning",
      "Quantitative RAG evaluation and production LLM trace monitoring",
    ],
  },
];

export const PROJECT_DETAILS_BY_TITLE = {
  "HRMS-Lite – Full-Stack HR Management System": {
    problem:
      "Small teams need a lightweight, reliable system to manage employee records and daily attendance without heavy enterprise overhead.",
    solution:
      "Built a full-stack HRMS using React (Vite) and FastAPI with validated REST APIs, duplicate handling, and MongoDB persistence.",
    features: [
      "Employee directory and attendance management with full CRUD workflows",
      "FastAPI REST endpoints with request validation and duplicate record handling",
      "Axios API integration deployed across Vercel (frontend) and Railway (backend)",
    ],
  },
  "E-Commerce Website": {
    title: "E-commerce Website – Full-Stack Web Application",
    problem:
      "Delivering a complete online shopping experience requires secure authentication, cart state, and structured order workflows.",
    solution:
      "Developed an Amazon/Flipkart-like e-commerce platform using Django and DRF for product browsing, cart management, and order processing.",
    features: [
      "User authentication, profile & address management, and password reset flows",
      "Product catalog, shopping cart, checkout, and order management workflows",
      "Responsive frontend powered by Django REST APIs and SQLite integration",
    ],
  },
  "Smart Personal Dashboard API": {
    problem:
      "Personal productivity tools often scatter expense tracking, scheduling, and external data feeds across disconnected services.",
    solution:
      "Engineered a secure FastAPI backend unifying JWT auth, expense tracking, weather/news feeds, sentiment analysis, and scheduled tasks.",
    features: [
      "JWT authentication, rate limiting (SlowAPI), and Swagger API documentation",
      "Background scheduling (APScheduler), TextBlob sentiment analysis, and Docker support",
    ],
  },
  "Task Management Application": {
    problem:
      "Teams and individuals need a clean, responsive task tracker backed by structured RESTful APIs.",
    solution:
      "Created a full-stack Task Management Application using Django and DRF with SQLite persistence and a responsive web interface.",
    features: [
      "Complete task CRUD operations via Django REST Framework APIs",
      "Responsive HTML, CSS, and JavaScript UI with SQLite storage",
    ],
  },
  "Flask News Application": {
    problem:
      "Aggregating real-time news from multiple sources by category requires clean API integration and fast server rendering.",
    solution:
      "Built a Flask web application integrating NewsAPI to fetch and display categorized real-time articles.",
    features: [
      "Category-based live news retrieval using NewsAPI",
      "Responsive Flask template UI with HTML and CSS",
    ],
  },
  "GST Billing Application": {
    problem:
      "Small businesses need an accurate, easy-to-use tool for GST-compliant invoice generation and inventory tracking.",
    solution:
      "Developed a Django-based GST Billing Application streamlining customer/product records, invoice creation, and financial tracking.",
    features: [
      "Customer and product inventory management with SQLite",
      "Automated GST invoice calculation and billing workflows",
    ],
  },
};

export const FALLBACK_PROJECTS = [
  {
    id: 1,
    title: "HRMS-Lite – Full-Stack HR Management System",
    description:
      "Built a full-stack HRMS using React (Vite) and FastAPI for employee and attendance management with validation, duplicate handling, and MongoDB integration.",
    tech_stack: ["React.js", "FastAPI", "MongoDB", "Axios", "REST APIs", "Vercel", "Railway"],
    github_link: "https://github.com/ainy07/hrms-lite",
    frontend_link: "https://hrms-lite-6lxp.vercel.app",
    backend_link: "https://hrms-lite-production-fa7e.up.railway.app/docs",
    demo_link: null,
    category: "web-development",
    images: [
      "/projects/hrms-1.png",
      "/projects/hrms-2.png",
      "/projects/hrms-3.png",
      "/projects/hrms-4.png",
    ],
  },
  {
    id: 2,
    title: "E-Commerce Website",
    description:
      "Built an Amazon/Flipkart-like e-commerce platform using Django and DRF for product, cart, and order management with authentication and responsive REST APIs.",
    tech_stack: ["Python", "Django", "DRF", "Django ORM", "HTML", "CSS", "Bootstrap", "JavaScript"],
    github_link: "https://github.com/Ainy07/shopping",
    frontend_link: null,
    backend_link: null,
    demo_link: null,
    category: "e-commerce",
    images: [
      "/projects/shopping-1.png",
      "/projects/shopping-2.png",
      "/projects/shopping-3.png",
      "/projects/shopping-4.png",
      "/projects/shopping-5.png",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "BSc Electronics",
    institution: "P. M. B. Gujarati Science College (DAVV University)",
    location: "Indore",
    duration: "2019 – 2022",
  },
  {
    degree: "Full Stack Development (Python)",
    institution: "PPTS",
    location: "Indore",
    duration: "May 2022 – Nov 2022",
  },
];

export const CERTIFICATIONS = [
  {
    title: "LLM Hacking Fundamentals",
    issuer: "CyberExam",
    issued: "Issued Nov 2026",
    credentialId: "CE-2026-781184",
  },
  {
    title: "Getting Started in Google Analytics",
    issuer: "Coursera",
    issued: "Issued Jun 2026",
    credentialId: "WIWJ8GX76VYL",
  },
];
