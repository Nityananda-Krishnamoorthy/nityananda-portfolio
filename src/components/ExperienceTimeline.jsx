import { motion } from "framer-motion";
import { FiBriefcase, FiBookOpen, FiAward, FiCalendar } from "react-icons/fi";
import { TIMELINE_DATA } from "../data/portfolioData";

const getIcon = (type) => {
  switch (type) {
    case "work":
      return <FiBriefcase className="w-4 h-4 text-violet-400" />;
    case "education":
      return <FiBookOpen className="w-4 h-4 text-cyan-400" />;
    default:
      return <FiAward className="w-4 h-4 text-purple-400" />;
  }
};

const ExperienceTimeline = () => {
  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-dark-900/40">
      <div className="ambient-glow top-1/2 left-1/3 w-96 h-96 bg-indigo-600/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-5xl">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3.5 py-1.5 rounded-full">
            Milestones & Career
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
            Journey & <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-300">Experience</span>
          </h2>
          <p className="text-gray-400 mt-4 text-base sm:text-lg">
            Academic achievements, self-driven software engineering projects, and full-stack development milestones.
          </p>
        </motion.div>

        {/* Timeline List */}
        <div className="relative pl-6 sm:pl-10 border-l border-white/10 space-y-12 ml-4 sm:ml-12">
          {TIMELINE_DATA.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline Node Icon */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-8 h-8 rounded-full bg-dark-900 border-2 border-violet-500/50 flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:scale-110 group-hover:border-violet-400 transition-all">
                {getIcon(item.type)}
              </div>

              {/* Timeline Card */}
              <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-violet-300 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full">
                    <FiCalendar className="w-3.5 h-3.5" />
                    <span>{item.period}</span>
                  </span>
                  <span className="text-xs font-mono uppercase text-gray-500">
                    {item.organization}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-violet-300 transition-colors">
                  {item.role}
                </h3>

                <p className="mt-3 text-sm text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ExperienceTimeline;
