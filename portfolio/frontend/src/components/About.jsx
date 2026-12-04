import {
  TbBrain,
  TbCloudComputing,
  TbDatabaseSearch,
  TbServerCog,
  TbSparkles,
} from "react-icons/tb";
import { ABOUT } from "../data/portfolioData";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const EXPERTISE_ICONS = [TbServerCog, TbBrain, TbDatabaseSearch, TbCloudComputing];

function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold mb-2">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Engineering Reliable Backends &amp; Production AI
            </h2>
          </div>
        </Reveal>

        {/* Creative Split Layout: Summary + Floating Glass Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <Reveal className="lg:col-span-7 flex" delay={60}>
            <div className="glass-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between w-full relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full opacity-15 blur-3xl accent-gradient"
              />
              <div className="space-y-4 relative z-10">
                <div className="flex flex-wrap gap-2 pb-1">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-900/10 dark:border-white/10">
                    API Architecture
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-900/10 dark:border-white/10">
                    RAG &amp; Vector Search
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-900/10 dark:border-white/10">
                    LLMOps &amp; Observability
                  </span>
                </div>

                <p className="text-base sm:text-lg text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                  {ABOUT.summary}
                </p>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {ABOUT.secondarySummary}
                </p>
              </div>

              {/* Technical Interests */}
              <div className="mt-8 pt-6 border-t border-slate-900/10 dark:border-white/10 relative z-10">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  <TbSparkles
                    className="text-[#5b4d9e] dark:text-[#c4b5fd]"
                    size={16}
                  />
                  Technical Interests
                </div>
                <div className="flex flex-wrap gap-2">
                  {ABOUT.technicalInterests.map((interest) => (
                    <span
                      key={interest}
                      className="accent-badge px-3 py-1.5 rounded-xl text-xs font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Professional Highlights */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT.highlights.map((item, idx) => (
              <Reveal key={item.label} delay={100 + idx * 50} className="flex">
                <TiltCard className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between w-full">
                  <span className="text-2xl sm:text-3xl font-extrabold accent-gradient-text">
                    {item.metric}
                  </span>
                  <div className="mt-3">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.label}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Areas of Expertise */}
        <div>
          <Reveal>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              Areas of Expertise
            </h3>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ABOUT.areasOfExpertise.map((area, index) => {
              const Icon = EXPERTISE_ICONS[index % EXPERTISE_ICONS.length];
              return (
                <Reveal key={area.title} delay={index * 60} className="flex">
                  <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 w-full">
                    <div className="w-10 h-10 rounded-xl accent-badge flex items-center justify-center mb-4">
                      <Icon size={20} />
                    </div>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                      {area.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {area.description}
                    </p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
