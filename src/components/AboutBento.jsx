import { motion } from "framer-motion";
import { FiDownload, FiCheck, FiCpu, FiTerminal, FiAward, FiExternalLink } from "react-icons/fi";
import avatar from "../assets/images/avatar.png";
import avatar1 from "../assets/images/avatar1.jpg";
import { PERSONAL_INFO } from "../data/portfolioData";

const AboutBento = ({ onOpenResume }) => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-dark-950">
      {/* Background ambient orbs */}
      <div className="ambient-glow top-1/3 left-10 w-96 h-96 bg-violet-600/10" />
      <div className="ambient-glow bottom-10 right-10 w-80 h-80 bg-indigo-600/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-6xl">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3.5 py-1.5 rounded-full">
            Engineering & Vision
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-300">Nityananda K</span>
          </h2>
          <p className="text-gray-400 mt-4 text-base sm:text-lg leading-relaxed">
            Bridging intuitive, high-fidelity front-end experiences with secure, data-driven backend architectures.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Bento Card 1: Core Profile & Bio (Span 8) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-8 glass-panel glass-panel-hover rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl pointer-events-none group-hover:bg-violet-600/20 transition-all duration-500" />
            
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-violet-500/40 shadow-lg">
                  <img
                    src={avatar1}
                    alt="Nityananda Portrait"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-dark-900" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{PERSONAL_INFO.fullName}</h3>
                  <p className="text-xs text-violet-400 font-mono">Senior Full-Stack & Systems Developer</p>
                </div>
              </div>

              <p className="text-gray-300 text-base leading-relaxed mb-4">
                I specialize in developing high-performance, secure, and scalable web applications using modern technologies including <strong className="text-white">React 19</strong>, <strong className="text-white">Node.js</strong>, <strong className="text-white">MongoDB</strong>, <strong className="text-white">Python</strong>, and <strong className="text-white">RESTful APIs</strong>.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                With a sharp eye for visual aesthetics and a solid foundation in software architecture, I engineer applications that combine engaging UI/UX with rock-solid server integrity. From social media engines and interactive 3D landing pages to AI assistants and administrative platforms, I turn ambitious concepts into polished products.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                <FiCheck className="w-4 h-4" />
                <span>Available for Full-time Roles & Contracts</span>
              </div>
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-violet-600/30 hover:bg-violet-600/50 border border-violet-500/40 px-4 py-2 rounded-xl transition-all"
              >
                <FiDownload className="w-3.5 h-3.5" />
                <span>Curriculum Vitae</span>
              </button>
            </div>
          </motion.div>

          {/* Bento Card 2: Avatar Photo Visual (Span 4) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-4 glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group"
          >
            <div className="relative w-44 h-52 sm:w-52 sm:h-60 rounded-2xl overflow-hidden bg-gradient-to-t from-violet-600/30 to-transparent p-1 border border-white/10">
              <img
                src={avatar}
                alt="Nityananda Avatar"
                className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="mt-4">
              <span className="text-xs font-mono text-gray-400">Based in</span>
              <h4 className="text-base font-bold text-white">{PERSONAL_INFO.location} • Global Availability</h4>
            </div>
          </motion.div>

          {/* Bento Card 3: Engineering Principles (Span 4) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-4 glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-400 mb-4">
                <FiCpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Core Engineering Pillars</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Prioritizing modular component design, type safety, optimized database indexing, and clean async event handling.
              </p>
            </div>
            <ul className="space-y-2 mt-4 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span>Responsive & Accessible Interfaces</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span>Scalable RESTful Backend Architecture</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span>Fast Core Web Vitals & Asset Bundling</span>
              </li>
            </ul>
          </motion.div>

          {/* Bento Card 4: Problem Solving & DSA (Span 4) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-4 glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                <FiTerminal className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">DSA & Problem Solving</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Strong proficiency in algorithms, data structures, and computational optimization in Python and JavaScript.
              </p>
            </div>
            <div className="mt-4 p-3 rounded-2xl bg-dark-900/60 border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono text-gray-400">Repositories</span>
                <p className="text-xl font-extrabold text-white">34+ Repos</p>
              </div>
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
                aria-label="GitHub Repositories"
              >
                <FiExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Bento Card 5: AI & Future Tech (Span 4) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-4 glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4">
                <FiAward className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">GenAI & Modern Frameworks</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Active experimentation with LLM orchestration (Google Gemini Pro, OpenAI), interactive 3D WebXR, and modern workflow automation.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-dark-850 border border-white/5 text-purple-300">
                Gemini API
              </span>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-dark-850 border border-white/5 text-cyan-300">
                WebXR / AR
              </span>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-dark-850 border border-white/5 text-indigo-300">
                Framer Motion
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutBento;
