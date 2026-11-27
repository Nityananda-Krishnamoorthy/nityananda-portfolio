import { lazy, Suspense, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiFileText, FiCode, FiLayers, FiGithub, FiLinkedin } from "react-icons/fi";
import { PERSONAL_INFO } from "../data/portfolioData";

// Lazy load Spline to prevent blocking initial render
const Spline = lazy(() => import("@splinetool/react-spline"));

const Hero = ({ onOpenResume }) => {
  const [load3D, setLoad3D] = useState(false);

  // Defer loading heavy 3D scene until after primary paint
  useEffect(() => {
    const timer = setTimeout(() => setLoad3D(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-grid-pattern"
    >
      {/* Ambient glowing radial orbs */}
      <div className="ambient-glow top-20 left-1/4 w-96 h-96 bg-violet-600/15 -translate-x-1/2 animate-glow-pulse" />
      <div className="ambient-glow bottom-20 right-10 w-[30rem] h-[30rem] bg-indigo-600/10 animate-float-slow" />
      <div className="ambient-glow top-1/2 right-1/4 w-72 h-72 bg-cyan-500/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Introduction */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Status Beacon */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold mb-6 shadow-sm shadow-emerald-500/10"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{PERSONAL_INFO.statusText}</span>
            </motion.div>

            {/* Main Greeting and Name */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-3"
            >
              <p className="text-gray-400 font-mono text-sm tracking-wider uppercase">
                Hello world, I'm
              </p>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
                Nityananda <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-300">
                  Krishnamoorthy
                </span>
              </h1>
            </motion.div>

            {/* Sub-headline & Bio */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-gray-300 font-medium max-w-2xl leading-relaxed"
            >
              Full-Stack Developer & Software Engineer crafting robust web platforms with the <span className="text-violet-300 font-semibold">MERN Stack</span>, <span className="text-violet-300 font-semibold">Python</span>, and cutting-edge <span className="text-cyan-300 font-semibold">AI integrations</span>.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-3 text-sm text-gray-400 max-w-xl leading-relaxed"
            >
              Dedicated to designing responsive user interfaces, scalable REST APIs, and data-driven systems with a strong foundation in Data Structures and algorithmic problem solving.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-violet-600/30 transition-all hover:scale-105 active:scale-95"
              >
                <span>View Featured Work</span>
                <FiArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-dark-850 hover:bg-dark-800 border border-white/10 hover:border-violet-500/40 text-gray-200 font-medium text-sm transition-all hover:scale-105 active:scale-95"
              >
                <FiFileText className="w-4 h-4 text-violet-400" />
                <span>Resume / CV</span>
              </button>

              <div className="flex items-center gap-2 pl-2">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all hover:scale-110"
                  aria-label="GitHub Profile"
                >
                  <FiGithub className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-blue-400 transition-all hover:scale-110"
                  aria-label="LinkedIn Profile"
                >
                  <FiLinkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-2xl pt-8 border-t border-white/10"
            >
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                    {stat.value}
                  </span>
                  <span className="text-xs text-gray-400 mt-1">{stat.label}</span>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right Column: Interactive 3D / Spline Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative w-full aspect-square max-w-lg mx-auto flex items-center justify-center"
          >
            {/* Glowing Cyber Sphere Canvas Container */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden glass-panel border border-violet-500/20 p-2 shadow-2xl shadow-violet-900/20 flex items-center justify-center">
              
              {load3D ? (
                <Suspense
                  fallback={
                    <div className="flex flex-col items-center justify-center gap-3 text-gray-400 animate-pulse">
                      <div className="w-16 h-16 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
                      <span className="text-xs font-mono">Loading 3D Scene...</span>
                    </div>
                  }
                >
                  <div className="w-full h-full min-h-[360px] relative">
                    <Spline
                      className="w-full h-full"
                      scene="https://prod.spline.design/DU4-64iZOGizxA5y/scene.splinecode"
                    />
                  </div>
                </Suspense>
              ) : (
                /* Sleek futuristic placeholder while Spline loads */
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center relative overflow-hidden bg-dark-900/80 rounded-2xl">
                  <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-violet-600/30 to-cyan-500/20 border border-violet-500/40 animate-spin-slow flex items-center justify-center mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500/40 to-purple-600/40 border border-cyan-400/30 flex items-center justify-center">
                      <FiCode className="w-8 h-8 text-violet-300" />
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-white mb-1">Interactive 3D Engine</h4>
                  <p className="text-xs text-gray-400 font-mono">Initializing Spline & WebGL shaders...</p>
                </div>
              )}

              {/* Floating tech badge */}
              <div className="absolute bottom-4 left-4 right-4 glass-dock px-4 py-2.5 rounded-2xl flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-2">
                  <FiLayers className="w-4 h-4 text-violet-400" />
                  <span className="text-xs font-semibold text-gray-200">React 19 + Three.js / Spline</span>
                </div>
                <span className="text-[10px] font-mono uppercase text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  Interactive
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
