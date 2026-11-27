import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiFolder, FiCheckCircle } from "react-icons/fi";
import { PROJECTS_DATA } from "../data/portfolioData";

const CATEGORIES = ["All", "Full Stack", "AI & GenAI", "Frontend & 3D", "Tools & Apps"];

const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-900/60 bg-grid-pattern">
      {/* Ambient background glow */}
      <div className="ambient-glow top-1/4 right-1/4 w-96 h-96 bg-purple-600/10" />
      <div className="ambient-glow bottom-1/4 left-1/4 w-96 h-96 bg-cyan-600/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-6xl">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3.5 py-1.5 rounded-full">
            Portfolio Showcase
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-300">Engineering Projects</span>
          </h2>
          <p className="text-gray-400 mt-4 text-base sm:text-lg">
            A curated selection of full-stack platforms, 3D interactive applications, and AI-powered tools built with modern standards.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === category
                  ? "text-white bg-violet-600 shadow-lg shadow-violet-600/30 scale-105"
                  : "text-gray-400 hover:text-white bg-dark-850 hover:bg-dark-800 border border-white/5"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-panel glass-panel-hover rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden group"
              >
                {/* Ambient Card Glow */}
                <div className="absolute top-0 right-0 w-52 h-52 bg-violet-500/5 rounded-full blur-2xl group-hover:bg-violet-500/15 transition-all duration-500 pointer-events-none" />

                <div>
                  {/* Card Header: Category Badge & Project Icon */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-violet-300 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full">
                      {project.badge}
                    </span>
                    <div className="flex items-center gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all hover:scale-110"
                          aria-label={`Source code for ${project.title}`}
                        >
                          <FiGithub className="w-4 h-4" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl bg-violet-500/20 hover:bg-violet-500/30 text-violet-300 hover:text-white border border-violet-500/30 transition-all hover:scale-110"
                          aria-label={`Live demo for ${project.title}`}
                        >
                          <FiExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-violet-300 transition-colors mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  {project.highlights && (
                    <div className="space-y-2 mb-6">
                      {project.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-gray-400">
                          <FiCheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Tech Badges & Action CTAs */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-white/5">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-dark-850 border border-white/5 text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600/20 hover:bg-violet-600 border border-violet-500/30 text-white font-semibold text-xs transition-all duration-300"
                      >
                        <span>Live Preview</span>
                        <FiExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-medium transition-all"
                      >
                        <FiGithub className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default ProjectsSection;
