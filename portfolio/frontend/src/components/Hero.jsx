import {
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMessageSquare,
} from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";
import AIAssistant3D from "./AIAssistant3D";
import NeuralGraph3D from "./NeuralGraph3D";
import TiltCard from "./TiltCard";

function Hero() {
  const openAssistant = (question) => {
    window.dispatchEvent(
      new CustomEvent("open-ai-assistant", {
        detail: question ? { question } : undefined,
      })
    );
  };

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="glass-card rounded-3xl p-8 sm:p-12 lg:p-14 relative overflow-hidden animate-fade-up">
          {/* Interactive 3D Neural / Vector Graph Backdrop */}
          <NeuralGraph3D className="absolute inset-0 w-full h-full opacity-60 dark:opacity-80" />

          {/* Soft vignette so typography remains crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#faf7f4]/85 via-[#faf7f4]/60 to-transparent dark:from-[#111216]/85 dark:via-[#111216]/60 dark:to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="coral-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {PROFILE.experienceBadge}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400">
                  <FiMapPin size={13} />
                  {PROFILE.location}
                </span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-stone-900 dark:text-stone-100 leading-tight">
                  {PROFILE.name}{" "}
                  <span className="text-stone-400 dark:text-stone-600 font-normal hidden sm:inline">
                    |
                  </span>{" "}
                  <span className="block sm:inline accent-gradient-text">
                    {PROFILE.role}
                  </span>
                </h1>
                <p className="mt-4 text-lg sm:text-xl text-stone-700 dark:text-stone-200 font-medium max-w-2xl leading-relaxed">
                  {PROFILE.tagline}
                </p>
              </div>

              {/* Core Focus Pills */}
              <div className="flex flex-wrap gap-2">
                {PROFILE.heroHighlights.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/75 dark:bg-white/5 text-stone-700 dark:text-stone-300 border border-stone-900/10 dark:border-white/10 backdrop-blur-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projects"
                  data-cursor="button"
                  className="accent-gradient text-white px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 shadow-md hover:opacity-95 transition-opacity"
                >
                  View My Projects
                  <FiArrowRight size={16} />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="button"
                  className="glass-card glass-card-hover px-5 py-3 rounded-xl text-sm font-semibold text-stone-800 dark:text-stone-100 inline-flex items-center gap-2"
                >
                  <FiDownload size={16} />
                  Download Resume
                </a>

                <a
                  href="#contact"
                  data-cursor="button"
                  className="glass-card glass-card-hover px-5 py-3 rounded-xl text-sm font-semibold text-stone-800 dark:text-stone-100 inline-flex items-center gap-2"
                >
                  <FiMail size={16} />
                  Contact Me
                </a>

                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    aria-label="LinkedIn Profile"
                    className="glass-card glass-card-hover px-4 py-3 rounded-xl text-sm font-semibold text-stone-700 dark:text-stone-200 inline-flex items-center gap-2"
                  >
                    <FiLinkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    aria-label="GitHub Profile"
                    className="glass-card glass-card-hover px-4 py-3 rounded-xl text-sm font-semibold text-stone-700 dark:text-stone-200 inline-flex items-center gap-2"
                  >
                    <FiGithub size={16} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Profile + Interactive AI Bot Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end gap-4">
              <TiltCard className="glass-card rounded-2xl p-5 w-full max-w-sm">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border border-stone-900/10 dark:border-white/15 flex-shrink-0">
                    <img
                      src={PROFILE.photo}
                      alt={`${PROFILE.name} — ${PROFILE.role}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-bold text-stone-900 dark:text-white">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                      Python · FastAPI · Django · GenAI · AWS
                    </p>
                    <div className="flex gap-2 mt-2.5">
                      <span className="accent-badge text-[10px] font-semibold px-2 py-0.5 rounded-md">
                        80–83% API Speedup
                      </span>
                      <span className="coral-badge text-[10px] font-semibold px-2 py-0.5 rounded-md">
                        RAG &amp; Agents
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>

              {/* Interactive AI Portfolio Assistant Card */}
              <TiltCard
                data-cursor="bot"
                onClick={() => openAssistant()}
                className="glass-card glass-card-hover rounded-2xl p-4 w-full max-w-sm cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#a78bfa]/15 via-stone-200/60 to-[#f28466]/15 dark:from-[#a78bfa]/15 dark:via-white/[0.04] dark:to-[#fb9278]/15 border border-stone-900/10 dark:border-white/15 flex-shrink-0 overflow-hidden">
                    <AIAssistant3D state="idle" className="w-24 h-24" />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#f28466] animate-pulse" />
                      <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                        AI Assistant
                      </span>
                    </div>
                    <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                      &ldquo;Hi! Ask me about Ainy&apos;s Backend &amp; AI experience, RAG systems, or projects.&rdquo;
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c8563a] dark:text-[#fda992]">
                      <FiMessageSquare size={13} />
                      Chat with AI Assistant →
                    </span>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
