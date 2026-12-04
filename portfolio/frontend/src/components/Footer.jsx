import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

function Footer() {
  return (
    <footer className="px-4 sm:px-6 pb-10 pt-6">
      <div className="max-w-6xl mx-auto glass-card rounded-2xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-base font-bold text-slate-900 dark:text-white">
            {PROFILE.name}{" "}
            <span className="text-sm font-medium accent-gradient-text">
              · {PROFILE.role}
            </span>
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            {PROFILE.location} · {PROFILE.email}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-[#c8563a] dark:hover:text-[#fda992] transition-colors"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-[#c8563a] dark:hover:text-[#fda992] transition-colors"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-[#c8563a] dark:hover:text-[#fda992] transition-colors"
          >
            <FiMail size={16} />
          </a>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
