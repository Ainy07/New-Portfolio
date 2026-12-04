import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold mb-2">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white tracking-tight">
              Let&apos;s Connect
            </h2>
            <p className="mt-2 text-sm sm:text-base text-stone-600 dark:text-stone-400">
              Open to Backend &amp; AI Engineering opportunities, system architecture discussions, and collaborations.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <Reveal delay={40} className="flex">
            <TiltCard
              as="a"
              href={`mailto:${PROFILE.email}`}
              data-cursor="link"
              className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between w-full"
            >
              <div className="w-11 h-11 rounded-xl accent-badge flex items-center justify-center mb-4">
                <FiMail size={20} />
              </div>
              <div>
                <p className="text-xs text-stone-500 dark:text-stone-400">Email</p>
                <p className="text-sm font-semibold text-stone-900 dark:text-white break-all mt-1">
                  {PROFILE.email}
                </p>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={90} className="flex">
            <TiltCard
              as="a"
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              data-cursor="link"
              className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between w-full"
            >
              <div className="w-11 h-11 rounded-xl accent-badge flex items-center justify-center mb-4">
                <FiPhone size={20} />
              </div>
              <div>
                <p className="text-xs text-stone-500 dark:text-stone-400">Phone</p>
                <p className="text-sm font-semibold text-stone-900 dark:text-white mt-1">
                  {PROFILE.phone}
                </p>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={140} className="flex">
            <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between w-full">
              <div className="w-11 h-11 rounded-xl accent-badge flex items-center justify-center mb-4">
                <FiMapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-stone-500 dark:text-stone-400">Location</p>
                <p className="text-sm font-semibold text-stone-900 dark:text-white mt-1">
                  {PROFILE.location}
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  Hometown: {PROFILE.hometown}
                </p>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={190} className="flex">
            <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between w-full">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-4">
                Social Links
              </p>
              <div className="space-y-2.5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="glass-card glass-card-hover rounded-xl px-4 py-2.5 flex items-center gap-2.5 text-sm font-semibold text-stone-800 dark:text-stone-100"
                >
                  <FiLinkedin size={16} className="text-[#5b4d9e] dark:text-[#c4b5fd]" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="glass-card glass-card-hover rounded-xl px-4 py-2.5 flex items-center gap-2.5 text-sm font-semibold text-stone-800 dark:text-stone-100"
                >
                  <FiGithub size={16} className="text-[#5b4d9e] dark:text-[#c4b5fd]" />
                  GitHub
                </a>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
