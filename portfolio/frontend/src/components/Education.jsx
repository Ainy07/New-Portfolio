import { FiAward, FiBookOpen, FiCalendar, FiMapPin } from "react-icons/fi";
import { CERTIFICATIONS, EDUCATION } from "../data/portfolioData";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold mb-2">
            Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education Column */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <FiBookOpen className="text-[#5b4d9e] dark:text-[#c4b5fd]" size={16} />
              Education
            </h3>
            <div className="space-y-4">
              {EDUCATION.map((edu, idx) => (
                <Reveal key={edu.degree} delay={idx * 70}>
                  <TiltCard
                    as="article"
                    maxTilt={2.5}
                    className="glass-card glass-card-hover rounded-2xl p-6"
                  >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-slate-300">
                      <FiCalendar size={12} className="text-[#5b4d9e] dark:text-[#c4b5fd]" />
                      {edu.duration}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <FiMapPin size={12} />
                    {edu.location}
                  </p>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <FiAward className="text-[#5b4d9e] dark:text-[#c4b5fd]" size={16} />
              Certifications
            </h3>
            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <Reveal key={cert.credentialId} delay={idx * 70}>
                  <TiltCard
                    as="article"
                    maxTilt={2.5}
                    className="glass-card glass-card-hover rounded-2xl p-6"
                  >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h4>
                    <span className="accent-badge text-xs font-mono px-2.5 py-1 rounded-lg">
                      {cert.issued}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {cert.issuer}
                  </p>
                  <p className="mt-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                    Credential ID: {cert.credentialId}
                  </p>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
