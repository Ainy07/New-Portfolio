import { useEffect, useState } from "react";
import {
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiGithub,
  FiLock,
  FiX,
} from "react-icons/fi";
import { TbApi, TbBrain } from "react-icons/tb";
import {
  FALLBACK_PROJECTS,
  PROFESSIONAL_AI_WORK,
  PROJECT_DETAILS_BY_TITLE,
} from "../data/portfolioData";
import { getProjects } from "../services/api";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

function ImageSlider({ images, title }) {
  const [current, setCurrent] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900/60">
        <span className="text-slate-500 text-xs">No preview available</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-slate-900/90">
      <img
        src={images[current]}
        alt={`${title} screenshot ${current + 1}`}
        className="w-full h-full object-contain transition-opacity duration-300"
      />
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={(e) => {
              e.stopPropagation();
              setCurrent((p) => (p - 1 + images.length) % images.length);
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-white bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <FiChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next screenshot"
            onClick={(e) => {
              e.stopPropagation();
              setCurrent((p) => (p + 1) % images.length);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-white bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <FiChevronRight size={16} />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button
                type="button"
                key={i}
                aria-label={`View screenshot ${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent(i);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                  i === current ? "bg-[#f28466] w-3" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const [current, setCurrent] = useState(0);
  const images = project.images || [];
  const meta = PROJECT_DETAILS_BY_TITLE[project.title] || {};
  const displayTitle = meta.title || project.title;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (images.length > 1 && e.key === "ArrowLeft") {
        setCurrent((p) => (p - 1 + images.length) % images.length);
      }
      if (images.length > 1 && e.key === "ArrowRight") {
        setCurrent((p) => (p + 1) % images.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [images.length, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={displayTitle}
    >
      <div
        className="relative w-full max-w-5xl rounded-2xl overflow-hidden flex flex-col bg-white/95 dark:bg-[#0c1222]/95 backdrop-blur-xl border border-slate-200 dark:border-white/15 shadow-2xl max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-slate-200 dark:border-white/10 flex-shrink-0">
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate">
              {displayTitle}
            </h3>
            <span className="accent-badge text-[11px] font-semibold px-2.5 py-0.5 rounded-full capitalize">
              {project.category.replace("-", " ")}
            </span>
            {(project.frontend_link || project.backend_link || project.demo_link) && (
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Live
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/20 transition-colors flex-shrink-0 cursor-pointer"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Screenshot Gallery */}
            {images.length > 0 && (
              <div className="lg:col-span-6 space-y-3">
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-center">
                  <img
                    src={images[current]}
                    alt={`${displayTitle} ${current + 1}`}
                    className="w-full h-full object-contain"
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous image"
                        onClick={() =>
                          setCurrent((p) => (p - 1 + images.length) % images.length)
                        }
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center bg-black/65 hover:bg-black/80 text-white transition-colors cursor-pointer"
                      >
                        <FiChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next image"
                        onClick={() => setCurrent((p) => (p + 1) % images.length)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center bg-black/65 hover:bg-black/80 text-white transition-colors cursor-pointer"
                      >
                        <FiChevronRight size={18} />
                      </button>
                      <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-black/65 text-white">
                        {current + 1} / {images.length}
                      </span>
                    </>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    {images.map((img, i) => (
                      <button
                        type="button"
                        key={img}
                        onClick={() => setCurrent(i)}
                        aria-label={`View screenshot ${i + 1}`}
                        className={`w-12 h-8 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                          i === current
                            ? "border-[#f28466] ring-2 ring-[#a78bfa]/30"
                            : "border-slate-200 dark:border-white/10 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={img}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Right: Project Details */}
            <div
              className={`${
                images.length > 0 ? "lg:col-span-6" : "lg:col-span-12"
              } space-y-5`}
            >
              {meta.problem && meta.solution ? (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold mb-1">
                      Problem Statement
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {meta.problem}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold mb-1">
                      Solution
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {meta.solution}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              )}

              {meta.features && meta.features.length > 0 && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">
                    Key Features
                  </p>
                  <ul className="space-y-2">
                    {meta.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <FiCheckCircle
                          size={16}
                          className="text-[#5b4d9e] dark:text-[#c4b5fd] mt-0.5 flex-shrink-0"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="accent-badge text-xs font-medium px-2.5 py-1 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                {project.github_link && (
                  <a
                    href={project.github_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 transition-colors"
                  >
                    <FiGithub size={15} />
                    GitHub
                  </a>
                )}
                {project.frontend_link && (
                  <a
                    href={project.frontend_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl accent-gradient text-white shadow-sm hover:opacity-95 transition-opacity"
                  >
                    <FiExternalLink size={15} />
                    Live Demo
                  </a>
                )}
                {project.backend_link && (
                  <a
                    href={project.backend_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl accent-badge"
                  >
                    <TbApi size={16} />
                    API Docs
                  </a>
                )}
                {project.demo_link && !project.frontend_link && (
                  <a
                    href={project.demo_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl accent-gradient text-white shadow-sm hover:opacity-95 transition-opacity"
                  >
                    <FiExternalLink size={15} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onClick }) {
  const isLive =
    project.frontend_link || project.backend_link || project.demo_link;
  const meta = PROJECT_DETAILS_BY_TITLE[project.title] || {};
  const displayTitle = meta.title || project.title;

  return (
    <TiltCard
      as="article"
      data-cursor="project"
      onClick={onClick}
      className="glass-card glass-card-hover rounded-2xl overflow-hidden group flex flex-col cursor-pointer h-full"
    >
      <div className="h-44 relative overflow-hidden">
        <ImageSlider images={project.images || []} title={displayTitle} />
        {isLive && (
          <span className="absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 backdrop-blur-md flex items-center gap-1 z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Live
          </span>
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between space-y-4">
        <div className="space-y-2.5">
          <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
            {displayTitle}
          </h3>

          {meta.problem ? (
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <p className="line-clamp-2">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  Problem:{" "}
                </span>
                {meta.problem}
              </p>
              <p className="line-clamp-2">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  Solution:{" "}
                </span>
                {meta.solution}
              </p>
            </div>
          ) : (
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
              {project.description}
            </p>
          )}
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tech_stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="accent-badge text-[10px] font-medium px-2 py-0.5 rounded-md"
              >
                {tech}
              </span>
            ))}
            {project.tech_stack.length > 4 && (
              <span className="text-[10px] text-slate-500 dark:text-slate-400 px-1.5 py-0.5">
                +{project.tech_stack.length - 4} more
              </span>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-900/10 dark:border-white/10 text-xs font-medium">
            <span className="text-[#5b4d9e] dark:text-[#c4b5fd]">
              View details →
            </span>
            <div
              className="flex items-center gap-3 text-slate-600 dark:text-slate-400"
              onClick={(e) => e.stopPropagation()}
            >
              {project.github_link && (
                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${displayTitle} GitHub`}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <FiGithub size={15} />
                </a>
              )}
              {(project.frontend_link || project.demo_link) && (
                <a
                  href={project.frontend_link || project.demo_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${displayTitle} Live Demo`}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <FiExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let active = true;
    getProjects()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setProjects(data);
        } else if (active) {
          setProjects(FALLBACK_PROJECTS);
        }
      })
      .catch(() => {
        if (active) setProjects(FALLBACK_PROJECTS);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = ["all", ...new Set(projects.map((p) => p.category))];
  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Part 1: Professional AI Engineering Work (Distinct from Personal Projects) */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-widest text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold mb-2">
                Production Systems
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                Professional AI Engineering Work
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Architectural capabilities built in production for an AI-powered hiring platform (high-level overview; proprietary code remains confidential).
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-xl glass-card text-slate-700 dark:text-slate-300 self-start">
              <FiLock size={13} className="text-[#5b4d9e] dark:text-[#c4b5fd]" />
              Enterprise / Confidential
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROFESSIONAL_AI_WORK.map((work, idx) => (
              <Reveal key={work.title} delay={idx * 70} className="flex">
                <TiltCard
                  as="article"
                  className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between space-y-5 w-full"
                >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="accent-badge text-[11px] font-semibold px-2.5 py-1 rounded-lg">
                      {work.category}
                    </span>
                    <TbBrain
                      size={20}
                      className="text-[#5b4d9e] dark:text-[#c4b5fd]"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {work.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Challenge:{" "}
                    </span>
                    {work.problem}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Architecture:{" "}
                    </span>
                    {work.solution}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {work.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <FiCheckCircle
                          size={14}
                          className="text-[#5b4d9e] dark:text-[#c4b5fd] mt-0.5 flex-shrink-0"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-900/10 dark:border-white/10">
                  {work.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-900/10 dark:border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Part 2: Featured Personal Projects */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-widest text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold mb-2">
                Personal Portfolio
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                Featured Projects
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Full-stack and backend applications with source code, API documentation, and live deployments.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="glass-card rounded-2xl h-80 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
                      filter === cat
                        ? "accent-gradient text-white shadow-sm"
                        : "glass-card text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {cat.replace("-", " ")}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onClick={() => setSelected(project)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

export default Projects;
