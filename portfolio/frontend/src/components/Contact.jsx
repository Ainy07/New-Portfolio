import { useState } from "react";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";
import { sendContactForm } from "../services/api";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      await sendContactForm(formData);
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    "w-full rounded-xl px-4 py-3 text-sm bg-white/70 dark:bg-white/[0.04] border border-slate-900/10 dark:border-white/10 text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#a78bfa]/50 focus:border-[#f28466] transition-all";

  return (
    <section id="contact" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold mb-2">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Let&apos;s Connect
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Open to Backend &amp; AI Engineering opportunities, system architecture discussions, and collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact Details & Social Links */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-card rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl accent-badge flex items-center justify-center flex-shrink-0">
                  <FiMail size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#c8563a] dark:hover:text-[#fda992] break-all transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl accent-badge flex items-center justify-center flex-shrink-0">
                  <FiPhone size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#c8563a] dark:hover:text-[#fda992] transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl accent-badge flex items-center justify-center flex-shrink-0">
                  <FiMapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {PROFILE.location}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Hometown: {PROFILE.hometown}
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Social Profiles
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card glass-card-hover rounded-xl px-4 py-3 flex items-center justify-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100"
                >
                  <FiLinkedin size={16} className="text-[#5b4d9e] dark:text-[#c4b5fd]" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card glass-card-hover rounded-xl px-4 py-3 flex items-center justify-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100"
                >
                  <FiGithub size={16} className="text-[#5b4d9e] dark:text-[#c4b5fd]" />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Ainy Gupta"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Backend / AI Engineering Opportunity"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full accent-gradient text-white px-6 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-opacity disabled:opacity-50 cursor-pointer"
              >
                <FiSend size={15} />
                {sending ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p className="text-emerald-600 dark:text-emerald-400 text-sm text-center font-medium">
                  Message sent successfully!
                </p>
              )}
              {status === "error" && (
                <p className="text-red-600 dark:text-red-400 text-sm text-center font-medium">
                  Couldn&apos;t send message right now. Please email directly at{" "}
                  {PROFILE.email}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
