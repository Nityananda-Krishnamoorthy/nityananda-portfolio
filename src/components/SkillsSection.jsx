import { useState } from "react";
import { motion } from "framer-motion";
import {
  BiLogoReact,
  BiLogoTypescript,
  BiLogoJavascript,
  BiLogoTailwindCss,
  BiLogoNodejs,
  BiLogoMongodb,
  BiLogoRedux,
  BiLogoGit,
  BiLogoDocker,
  BiLogoPython,
} from "react-icons/bi";
import { DiJava, DiMysql } from "react-icons/di";
import { SiGoogle, SiFastapi, SiFigma, SiVercel, SiPostman } from "react-icons/si";
import { SKILLS_DATA } from "../data/portfolioData";

// Icon mapping helper
const getSkillIcon = (name) => {
  const iconClass = "w-6 h-6 shrink-0";
  switch (name) {
    case "React 19":
      return <BiLogoReact className={`${iconClass} text-cyan-400`} />;
    case "TypeScript":
      return <BiLogoTypescript className={`${iconClass} text-blue-400`} />;
    case "JavaScript (ES6+)":
      return <BiLogoJavascript className={`${iconClass} text-yellow-400`} />;
    case "Tailwind CSS":
      return <BiLogoTailwindCss className={`${iconClass} text-sky-400`} />;
    case "Node.js":
      return <BiLogoNodejs className={`${iconClass} text-emerald-400`} />;
    case "Express.js":
      return <BiLogoNodejs className={`${iconClass} text-gray-300`} />;
    case "MongoDB":
      return <BiLogoMongodb className={`${iconClass} text-green-400`} />;
    case "MySQL":
      return <DiMysql className={`${iconClass} text-blue-300`} />;
    case "Python":
      return <BiLogoPython className={`${iconClass} text-yellow-300`} />;
    case "Java":
      return <DiJava className={`${iconClass} text-red-400`} />;
    case "Docker":
      return <BiLogoDocker className={`${iconClass} text-sky-500`} />;
    case "Git & GitHub":
      return <BiLogoGit className={`${iconClass} text-orange-400`} />;
    case "Redux / Zustand":
      return <BiLogoRedux className={`${iconClass} text-purple-400`} />;
    case "Gemini API":
      return <SiGoogle className={`${iconClass} text-violet-400`} />;
    case "Figma":
      return <SiFigma className={`${iconClass} text-pink-400`} />;
    case "Vercel & Render":
      return <SiVercel className={`${iconClass} text-white`} />;
    case "Postman":
      return <SiPostman className={`${iconClass} text-orange-500`} />;
    default:
      return <BiLogoReact className={`${iconClass} text-violet-400`} />;
  }
};

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-dark-950">
      <div className="ambient-glow top-1/3 left-10 w-96 h-96 bg-violet-600/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-6xl">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3.5 py-1.5 rounded-full">
            Technical Ecosystem
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-300">Modern Tech Stack</span>
          </h2>
          <p className="text-gray-400 mt-4 text-base sm:text-lg">
            Proven competencies in developing robust full-stack applications, scalable backend APIs, database management, and AI integration.
          </p>
        </motion.div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {SKILLS_DATA.map((group, idx) => (
            <button
              key={group.category}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeTab === idx
                  ? "text-white bg-violet-600 shadow-lg shadow-violet-600/30 scale-105"
                  : "text-gray-400 hover:text-white bg-dark-850 hover:bg-dark-800 border border-white/5"
              }`}
            >
              {group.category}
            </button>
          ))}
        </div>

        {/* Current Category Skills Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {SKILLS_DATA[activeTab].skills.map((skill, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-dark-900 border border-white/5 group-hover:border-violet-500/30 transition-colors">
                  {getSkillIcon(skill.name)}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                    {skill.name}
                  </h4>
                  <span className="text-[11px] font-mono text-gray-400">
                    {skill.level}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Overall Tech Highlights Strip */}
        <div className="mt-16 p-6 rounded-3xl glass-dock flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-bold text-white">Full-Stack Architecture & Continuous Learning</h4>
            <p className="text-xs text-gray-400">
              Continuously integrating state-of-the-art tools, libraries, and generative AI frameworks into active production workflows.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl">
              ● Ready for Scaled Production
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;
