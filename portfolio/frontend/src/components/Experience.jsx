import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";
import { EXPERIENCES } from "../data/portfolioData";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold mb-2">
              Career Journey
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Professional Experience
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              2.4+ years of hands-on engineering across backend APIs, microservices, cloud deployment, and production AI systems.
            </p>
          </div>
        </Reveal>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-6">
          {/* Vertical Line */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-3 bottom-3 w-px bg-gradient-to-b from-[#8b7ec8] via-[#f28466]/45 to-transparent"
          />

          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={`${exp.company}-${exp.duration}`} delay={idx * 60}>
              <TiltCard
                as="article"
                maxTilt={2.2}
                className="relative glass-card glass-card-hover rounded-2xl p-6 sm:p-7"
              >
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className={`absolute -left-[22px] sm:-left-[31px] top-7 w-3.5 h-3.5 rounded-full border-2 ${
                    exp.current
                      ? "bg-[#8b7ec8] border-white dark:border-slate-900 ring-4 ring-[#a78bfa]/20"
                      : "bg-slate-400 dark:bg-slate-600 border-white dark:border-slate-900"
                  }`}
                />

                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="accent-badge text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-700 dark:text-slate-300 font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <FiBriefcase
                          size={14}
                          className="text-[#5b4d9e] dark:text-[#c4b5fd]"
                        />
                        {exp.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 font-normal">
                        <FiMapPin size={14} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3 py-1.5 rounded-xl bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-slate-300 self-start">
                    <FiCalendar
                      size={13}
                      className="text-[#5b4d9e] dark:text-[#c4b5fd]"
                    />
                    {exp.duration}
                  </div>
                </div>

                {/* Achievement Highlights */}
                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {exp.achievements.map((item) => (
                      <span
                        key={item}
                        className="accent-badge text-[11px] font-semibold px-2.5 py-1 rounded-lg"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                {/* Responsibilities */}
                <ul className="space-y-2.5">
                  {exp.responsibilities.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8b7ec8] dark:bg-[#fb9278] flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
