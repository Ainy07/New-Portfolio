import {
  ABOUT,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  EXPLORED_TECHNOLOGIES,
  FALLBACK_PROJECTS,
  PROFESSIONAL_AI_WORK,
  PROFILE,
  SKILL_CATEGORIES,
} from "./portfolioData";

export const SUGGESTED_QUESTIONS = [
  "Who is Ainy?",
  "What are her technical skills?",
  "Tell me about her AI projects.",
  "What is her experience with RAG and Agentic AI?",
  "What backend technologies does she use?",
  "How can I contact her?",
];

export const WELCOME_MESSAGE =
  "Hi! I'm Ainy's AI Portfolio Assistant. Ask me about her 2.4+ years of experience as a Backend & AI Engineer, her RAG & Agentic AI work, technical skills, projects, or how to get in touch.";

export function answerPortfolioQuestion(rawQuery) {
  const q = rawQuery.trim().toLowerCase();

  if (!q) {
    return {
      text: WELCOME_MESSAGE,
      links: [],
    };
  }

  // Greeting
  if (/^(hi|hello|hey|namaste|good morning|good evening)\b/.test(q)) {
    return {
      text: `Hello! I'm Ainy's AI Assistant. ${PROFILE.name} is a ${PROFILE.role} with ${PROFILE.experienceBadge.toLowerCase()}. What would you like to know about her work, skills, or projects?`,
      links: [{ label: "View Projects", href: "#projects" }],
    };
  }

  // Contact
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("reach") ||
    q.includes("linkedin") ||
    q.includes("github") ||
    q.includes("hire")
  ) {
    return {
      text: `You can reach ${PROFILE.name} directly:\n• Email: ${PROFILE.email}\n• Phone: ${PROFILE.phone}\n• Current Location: ${PROFILE.location} (Hometown: ${PROFILE.hometown})\nYou can also connect via LinkedIn, GitHub, or the Contact form on this page.`,
      links: [
        { label: "Go to Contact", href: "#contact" },
        { label: "LinkedIn", href: PROFILE.linkedin, external: true },
        { label: "GitHub", href: PROFILE.github, external: true },
      ],
    };
  }

  // Resume
  if (q.includes("resume") || q.includes("cv")) {
    return {
      text: `You can view or download ${PROFILE.name}'s latest CV directly using the Resume link.`,
      links: [{ label: "Open Resume", href: PROFILE.resumeUrl, external: true }],
    };
  }

  // RAG & Agentic AI specifically
  if (
    q.includes("rag") ||
    q.includes("agentic") ||
    q.includes("agent") ||
    q.includes("llmops") ||
    q.includes("langfuse") ||
    q.includes("ragas")
  ) {
    return {
      text: `At Code1 Tech Systems (Jul 2026 – Present), Ainy builds AI agents, agentic AI workflows, and RAG pipelines using LLMs, LangChain, LangGraph, Neo4j, and vector databases (including pgvector). She evaluates RAG quality with RAGAS and traces/monitors LLM applications with Langfuse and Logfire.`,
      links: [
        { label: "AI Engineering Work", href: "#projects" },
        { label: "Experience", href: "#experience" },
      ],
    };
  }

  // AI projects / professional AI work
  if (
    (q.includes("ai") && q.includes("project")) ||
    q.includes("hiring platform") ||
    q.includes("parsing") ||
    q.includes("matching")
  ) {
    const workSummary = PROFESSIONAL_AI_WORK.map(
      (w) => `• ${w.title}: ${w.solution}`
    ).join("\n");
    return {
      text: `In her current role at Code1 Tech Systems, Ainy works on an AI-powered hiring platform covering CV & JD parsing, AI scoring, candidate-job matching, and AI bot interviews:\n${workSummary}\n\n(Proprietary company code remains confidential.)`,
      links: [{ label: "See AI Work", href: "#projects" }],
    };
  }

  // Backend technologies
  if (
    q.includes("backend") ||
    q.includes("fastapi") ||
    q.includes("django") ||
    q.includes("api") ||
    q.includes("redis")
  ) {
    const backendCat = SKILL_CATEGORIES.find((c) => c.id === "backend");
    const dbCat = SKILL_CATEGORIES.find((c) => c.id === "databases");
    return {
      text: `Ainy's backend stack includes: ${backendCat.skills.join(", ")}.\n\nFor databases & caching, she works with: ${dbCat.skills.join(", ")}.\n\nShe has improved API performance by 80–83% using Django, FastAPI, and Redis caching.`,
      links: [{ label: "Backend Skills", href: "#skills" }],
    };
  }

  // All technical skills
  if (q.includes("skill") || q.includes("tech") || q.includes("stack")) {
    const summary = SKILL_CATEGORIES.map(
      (c) => `• ${c.title}: ${c.skills.slice(0, 6).join(", ")}${c.skills.length > 6 ? "..." : ""}`
    ).join("\n");
    return {
      text: `Here is Ainy's technical stack:\n${summary}\n• ${EXPLORED_TECHNOLOGIES.title}: ${EXPLORED_TECHNOLOGIES.skills.join(", ")}`,
      links: [{ label: "Explore Skills", href: "#skills" }],
    };
  }

  // Personal projects
  if (q.includes("project") || q.includes("hrms") || q.includes("commerce")) {
    const list = FALLBACK_PROJECTS.map(
      (p) => `• ${p.title} (${p.tech_stack.slice(0, 4).join(", ")})`
    ).join("\n");
    return {
      text: `Ainy's featured personal projects include:\n${list}\n\nShe has also built Smart Personal Dashboard API, Task Management Application, Flask News Application, and GST Billing Application — plus production AI work on an AI-powered hiring platform.`,
      links: [{ label: "View Projects", href: "#projects" }],
    };
  }

  // Experience & achievements
  if (
    q.includes("experience") ||
    q.includes("work") ||
    q.includes("company") ||
    q.includes("career") ||
    q.includes("achievement") ||
    q.includes("years")
  ) {
    const roles = EXPERIENCES.map(
      (e) => `• ${e.role} at ${e.company} (${e.duration})`
    ).join("\n");
    return {
      text: `Ainy has ${PROFILE.experienceBadge.toLowerCase()}:\n${roles}\n\nKey measurable achievements: 80–83% backend API performance improvement at Medinatal Healthcare, and 40% efficiency improvement with 25% error reduction at Affimintus Technologies.`,
      links: [{ label: "View Timeline", href: "#experience" }],
    };
  }

  // Education & certifications
  if (
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("college") ||
    q.includes("certif") ||
    q.includes("cyberexam") ||
    q.includes("coursera")
  ) {
    const edu = EDUCATION.map(
      (e) => `• ${e.degree} — ${e.institution} (${e.duration})`
    ).join("\n");
    const certs = CERTIFICATIONS.map(
      (c) => `• ${c.title} — ${c.issuer} (${c.issued}, ID: ${c.credentialId})`
    ).join("\n");
    return {
      text: `Education:\n${edu}\n\nCertifications:\n${certs}`,
      links: [{ label: "View Credentials", href: "#education" }],
    };
  }

  // Who is Ainy?
  if (q.includes("who") || q.includes("about") || q.includes("ainy") || q.includes("intro")) {
    return {
      text: `${ABOUT.summary}\n\n${ABOUT.secondarySummary}`,
      links: [
        { label: "About Ainy", href: "#about" },
        { label: "View Experience", href: "#experience" },
      ],
    };
  }

  // Fallback — strictly grounded
  return {
    text: `I can only answer based on Ainy Gupta's verified CV and Technical Skills. Try asking about her Backend & AI experience, RAG & Agentic AI work, technical skills, projects (like HRMS-Lite or E-Commerce), education, certifications, or contact details.`,
    links: [
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
    ],
  };
}
