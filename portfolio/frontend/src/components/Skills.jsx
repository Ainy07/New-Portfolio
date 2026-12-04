import { useState } from "react";
import {
  SiCss,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiGithubactions,
  SiGrafana,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNeo4J,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSqlalchemy,
  SiStreamlit,
} from "react-icons/si";
import {
  TbActivityHeartbeat,
  TbApi,
  TbBolt,
  TbBrain,
  TbBrandAws,
  TbCloudUpload,
  TbCompass,
  TbCpu,
  TbDatabase,
  TbFileText,
  TbGitBranch,
  TbLayersIntersect,
  TbLock,
  TbRobot,
  TbSearch,
  TbServer,
  TbShieldCheck,
  TbSparkles,
  TbTerminal2,
  TbVectorTriangle,
} from "react-icons/tb";
import { EXPLORED_TECHNOLOGIES, SKILL_CATEGORIES } from "../data/portfolioData";
import Reveal from "./Reveal";
import SkillConstellation3D from "./SkillConstellation3D";
import TiltCard from "./TiltCard";

const SKILL_ICON_MAP = {
  Python: SiPython,
  Django: SiDjango,
  FastAPI: SiFastapi,
  Flask: SiFlask,
  DRF: TbApi,
  "REST APIs": TbApi,
  SQLAlchemy: SiSqlalchemy,
  Microservices: TbLayersIntersect,
  "System Design": TbServer,
  "API Optimization": TbBolt,
  "API Security": TbShieldCheck,
  JWT: TbLock,
  RBAC: TbShieldCheck,
  "Asynchronous Programming": TbCpu,
  "Background Processing": TbTerminal2,

  LLMs: TbBrain,
  "GPT Models": TbSparkles,
  "Generative AI": TbSparkles,
  "Prompt Engineering": TbFileText,
  "Advanced Prompt Engineering": TbFileText,
  Embeddings: TbVectorTriangle,
  RAG: TbSearch,
  "Agentic RAG": TbRobot,
  "Agentic AI": TbRobot,
  "AI Agents": TbRobot,
  "Tool Calling": TbApi,
  MCP: TbGitBranch,
  "AI Guardrails": TbShieldCheck,
  "Document Intelligence": TbFileText,
  "AI-powered Document Processing": TbFileText,

  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  Neo4j: SiNeo4J,
  pgvector: TbVectorTriangle,
  Redis: SiRedis,
  "Vector Databases": TbDatabase,
  SQL: TbDatabase,
  "Semantic Search": TbSearch,
  "Vector Storage": TbDatabase,
  "Database Schema Design": TbServer,

  LangChain: SiLangchain,
  LangGraph: TbGitBranch,
  "Sentence Transformers": TbVectorTriangle,
  "Batch Processing": TbCpu,

  Langfuse: TbActivityHeartbeat,
  RAGAS: TbActivityHeartbeat,
  Logfire: TbActivityHeartbeat,
  Grafana: SiGrafana,
  "LLM Observability": TbActivityHeartbeat,
  "LLM Evaluation": TbActivityHeartbeat,
  "RAG Evaluation": TbActivityHeartbeat,
  "AI Application Monitoring": TbActivityHeartbeat,
  "Prompt Tracking": TbFileText,

  "AWS EC2": TbBrandAws,
  "AWS S3": TbBrandAws,
  "AWS Infrastructure": TbBrandAws,
  Docker: SiDocker,
  "CI/CD": TbGitBranch,
  "GitHub Actions": SiGithubactions,
  "Cloud Deployment": TbCloudUpload,
  "Production Deployment": TbCloudUpload,

  "React.js": SiReact,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss,

  Docling: TbFileText,
  FAISS: TbVectorTriangle,
  Streamlit: SiStreamlit,
};

const CATEGORY_ICON_MAP = {
  backend: TbServer,
  "ai-genai": TbBrain,
  databases: TbDatabase,
  "ai-frameworks": TbGitBranch,
  llmops: TbActivityHeartbeat,
  "cloud-devops": TbBrandAws,
  frontend: SiReact,
};

function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold mb-2">
              Technical Skills
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Backend, AI &amp; Cloud Stack
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Technologies and engineering disciplines used across production backend services and AI systems.
            </p>
          </div>
        </div>

        {/* Interactive 3D Skill Constellation */}
        <Reveal>
          <SkillConstellation3D
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </Reveal>

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === "all"
                ? "accent-gradient text-white shadow-sm"
                : "glass-card text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === category.id
                  ? "accent-gradient text-white shadow-sm"
                  : "glass-card text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category) => {
            const CategoryIcon = CATEGORY_ICON_MAP[category.id] || TbServer;
            return (
              <TiltCard
                key={category.id}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl accent-badge flex items-center justify-center flex-shrink-0">
                      <CategoryIcon size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-white/5 text-slate-600 dark:text-slate-400">
                    {category.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const SkillIcon = SKILL_ICON_MAP[skill] || TbSparkles;
                    return (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white/60 dark:bg-white/[0.04] text-slate-800 dark:text-slate-200 border border-slate-900/10 dark:border-white/10 hover:border-[#f28466]/40 transition-colors"
                      >
                        <SkillIcon
                          size={14}
                          className="text-[#5b4d9e] dark:text-[#c4b5fd] flex-shrink-0"
                        />
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Explored Technologies (Kept Separate) */}
        <div className="glass-card rounded-2xl p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl accent-badge flex items-center justify-center flex-shrink-0">
                <TbCompass size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {EXPLORED_TECHNOLOGIES.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {EXPLORED_TECHNOLOGIES.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {EXPLORED_TECHNOLOGIES.skills.map((skill) => {
                const SkillIcon = SKILL_ICON_MAP[skill] || TbSparkles;
                return (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium accent-badge"
                  >
                    <SkillIcon size={14} />
                    {skill}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
