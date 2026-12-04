import { useEffect, useRef, useState } from "react";
import {
  FiMessageSquare,
  FiSend,
  FiVolume2,
  FiVolumeX,
  FiX,
} from "react-icons/fi";
import {
  answerPortfolioQuestion,
  SUGGESTED_QUESTIONS,
  WELCOME_MESSAGE,
} from "../data/assistantKnowledge";
import AIAssistant3D from "./AIAssistant3D";

function AIAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcomeBubble, setShowWelcomeBubble] = useState(true);
  const [botState, setBotState] = useState("idle");
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      sender: "bot",
      text: WELCOME_MESSAGE,
      links: [],
    },
  ]);

  const messagesEndRef = useRef(null);
  const speechSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcomeBubble(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const speakText = (text) => {
    if (!speechSupported || !voiceEnabled) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        text.replace(/•/g, "").slice(0, 320)
      );
      utterance.rate = 1.02;
      utterance.onend = () => setBotState("idle");
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech synthesis errors gracefully
    }
  };

  const askQuestion = (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
      links: [],
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setBotState("thinking");

    setTimeout(() => {
      const reply = answerPortfolioQuestion(trimmed);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: reply.text,
        links: reply.links || [],
      };
      setMessages((prev) => [...prev, botMsg]);
      setBotState("speaking");
      speakText(reply.text);

      setTimeout(() => {
        setBotState((prev) => (prev === "speaking" ? "idle" : prev));
      }, 2200);
    }, 320);
  };

  useEffect(() => {
    const handleOpenEvent = (e) => {
      setIsOpen(true);
      setShowWelcomeBubble(false);
      if (e?.detail?.question) {
        askQuestion(e.detail.question);
      }
    };
    window.addEventListener("open-ai-assistant", handleOpenEvent);
    return () => window.removeEventListener("open-ai-assistant", handleOpenEvent);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voiceEnabled]);

  const handleSubmit = (e) => {
    e.preventDefault();
    askQuestion(input);
  };

  const toggleVoice = () => {
    if (voiceEnabled && speechSupported) {
      window.speechSynthesis.cancel();
    }
    setVoiceEnabled((prev) => !prev);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ainy's AI Portfolio Assistant"
          className="w-[calc(100vw-2rem)] sm:w-[400px] max-h-[76vh] rounded-2xl overflow-hidden flex flex-col bg-[#faf7f4]/95 dark:bg-[#17181f]/95 backdrop-blur-xl border border-stone-300/70 dark:border-white/15 shadow-2xl animate-fade-up"
        >
          {/* Header with Live 3D Bot */}
          <div className="px-4 py-3 border-b border-stone-200 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-stone-200/70 dark:bg-white/5 border border-stone-300/60 dark:border-white/10 overflow-hidden flex-shrink-0">
                <AIAssistant3D state={botState} size="sm" className="w-12 h-12" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-stone-900 dark:text-white leading-tight">
                  Ainy&apos;s AI Assistant
                </h3>
                <p className="text-[11px] font-mono text-stone-500 dark:text-stone-400 flex items-center gap-1.5 mt-0.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${botState === "thinking"
                      ? "bg-amber-400 animate-pulse"
                      : botState === "speaking"
                        ? "bg-[#f28466] animate-pulse"
                        : "bg-emerald-500"
                      }`}
                  />
                  {botState === "thinking"
                    ? "Thinking..."
                    : botState === "speaking"
                      ? "Responding"
                      : "Grounded in CV & Skills"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {speechSupported && (
                <button
                  type="button"
                  onClick={toggleVoice}
                  aria-label={voiceEnabled ? "Mute voice replies" : "Enable voice replies"}
                  title={voiceEnabled ? "Mute voice replies" : "Enable voice replies"}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {voiceEnabled ? <FiVolume2 size={15} /> : <FiVolumeX size={15} />}
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI assistant"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <FiX size={16} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"
                  }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${msg.sender === "user"
                    ? "accent-gradient text-white shadow-sm"
                    : "bg-white/90 dark:bg-white/[0.06] text-stone-800 dark:text-stone-200 border border-stone-200 dark:border-white/10"
                    }`}
                >
                  {msg.text}
                </div>
                {msg.links && msg.links.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {msg.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        onClick={() => {
                          if (!link.external) setIsOpen(false);
                        }}
                        className="accent-badge text-[11px] font-medium px-2.5 py-1 rounded-lg hover:opacity-90 transition-opacity"
                      >
                        {link.label} →
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          <div className="px-4 py-2.5 border-t border-stone-200 dark:border-white/10 bg-stone-100/70 dark:bg-white/[0.02]">
            <p className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">
              Suggested Questions
            </p>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => askQuestion(q)}
                  className="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white dark:bg-white/[0.06] text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-white/10 hover:border-[#f28466]/60 transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-stone-200 dark:border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setBotState(e.target.value ? "listening" : "idle");
              }}
              placeholder="Ask about skills, RAG, projects..."
              className="flex-1 rounded-xl px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-white/[0.05] border border-stone-200 dark:border-white/10 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#a78bfa]/50"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="w-9 h-9 rounded-xl accent-gradient text-white flex items-center justify-center shadow-sm hover:opacity-95 transition-opacity flex-shrink-0 cursor-pointer"
            >
              <FiSend size={14} />
            </button>
          </form>
        </div>
      )}

      {/* Welcome Bubble + Floating 3D Launcher */}
      {!isOpen && (
        <div className="flex items-end gap-3">
          {showWelcomeBubble && (
            <div className="hidden sm:flex items-center gap-2 max-w-xs glass-card rounded-2xl px-4 py-2.5 text-xs text-stone-800 dark:text-stone-200 shadow-lg animate-fade-up">
              <span>
                Hi! Ask my <strong className="font-semibold">AI Assistant</strong> about Ainy&apos;s Backend &amp; AI work.
              </span>
              <button
                type="button"
                onClick={() => setShowWelcomeBubble(false)}
                aria-label="Dismiss welcome message"
                className="text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
              >
                <FiX size={14} />
              </button>
            </div>
          )}

          <button
            type="button"
            data-cursor="bot"
            onClick={() => {
              setIsOpen(true);
              setShowWelcomeBubble(false);
            }}
            aria-label="Open AI Portfolio Assistant"
            className="group relative w-16 h-16 rounded-2xl glass-card glass-card-hover p-1 flex items-center justify-center shadow-xl cursor-pointer"
          >
            <AIAssistant3D state={botState} size="sm" className="w-14 h-14" />
            <span className="absolute -top-1.5 -left-1.5 w-6 h-6 rounded-full accent-gradient text-white flex items-center justify-center shadow-md">
              <FiMessageSquare size={11} />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

export default AIAssistantWidget;
