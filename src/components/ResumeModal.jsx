import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiExternalLink, FiDownload, FiCheckCircle } from "react-icons/fi";
import confetti from "canvas-confetti";
import { PERSONAL_INFO } from "../data/portfolioData";

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#a855f7', '#6366f1', '#38bdf8', '#10b981']
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative w-full max-w-2xl bg-dark-900 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl z-10 overflow-hidden"
        >
          {/* Ambient header glow */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <FiX className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-400 font-bold">
              CV
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Curriculum Vitae</h3>
              <p className="text-xs text-gray-400">{PERSONAL_INFO.fullName} • Software Engineer</p>
            </div>
          </div>

          {/* Summary Details */}
          <div className="space-y-4 mb-8">
            <div className="p-4 rounded-2xl bg-dark-850 border border-white/5">
              <h4 className="text-sm font-semibold text-violet-300 mb-2">Profile Overview</h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                Full-stack developer with 4+ years of hands-on coding and project building experience. Proficient in React, Node.js, Express, MongoDB, Python, RESTful API design, and Gemini AI integrations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-dark-850 border border-white/5 flex items-center gap-2 text-gray-300">
                <FiCheckCircle className="text-emerald-400 shrink-0" />
                <span>MERN & Full-Stack Web</span>
              </div>
              <div className="p-3 rounded-xl bg-dark-850 border border-white/5 flex items-center gap-2 text-gray-300">
                <FiCheckCircle className="text-emerald-400 shrink-0" />
                <span>Data Structures & Algorithms</span>
              </div>
              <div className="p-3 rounded-xl bg-dark-850 border border-white/5 flex items-center gap-2 text-gray-300">
                <FiCheckCircle className="text-emerald-400 shrink-0" />
                <span>REST APIs & JWT Security</span>
              </div>
              <div className="p-3 rounded-xl bg-dark-850 border border-white/5 flex items-center gap-2 text-gray-300">
                <FiCheckCircle className="text-emerald-400 shrink-0" />
                <span>GenAI & WebXR Integration</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href={PERSONAL_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={triggerConfetti}
              className="w-full sm:flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-violet-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <FiExternalLink className="w-4 h-4" />
              <span>Open in Google Drive</span>
            </a>
            <a
              href={PERSONAL_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={triggerConfetti}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm transition-all"
            >
              <FiDownload className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ResumeModal;
