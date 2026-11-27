import { FiArrowUp, FiHeart } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";
import Logo from "/icon.png";
import { PERSONAL_INFO } from "../data/portfolioData";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-dark-950 border-t border-white/5 py-12 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-white/5">
          
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-500 p-0.5">
              <img
                src={Logo}
                alt="Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <h4 className="text-base font-bold text-white tracking-tight">Nityananda K</h4>
              <p className="text-xs text-gray-400">Full-Stack Developer & AI Systems Engineer</p>
            </div>
          </div>

          {/* Quick Section Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-gray-400">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#journey" className="hover:text-white transition-colors">Journey</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all hover:scale-110"
                aria-label="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-blue-400 transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-sky-400 transition-all hover:scale-110"
                aria-label="Twitter"
              >
                <FaTwitter className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.socials.email}
                className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-violet-400 transition-all hover:scale-110"
                aria-label="Email"
              >
                <FaEnvelope className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-violet-600/20 hover:bg-violet-600 border border-violet-500/30 text-white transition-all hover:scale-110"
              aria-label="Scroll to top"
              title="Back to Top"
            >
              <FiArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Credits & Year */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Nityananda Krishnamoorthy. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Built with precision using</span>
            <span className="text-gray-300 font-semibold">React 19, Tailwind CSS & Framer Motion</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
