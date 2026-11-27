import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";
import confetti from "canvas-confetti";
import { FiMail, FiSend, FiCopy, FiCheck, FiMapPin, FiMessageSquare } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { PERSONAL_INFO } from "../data/portfolioData";

const ContactSection = () => {
  const formRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    toast.success("Email copied to clipboard!", {
      style: {
        background: '#141420',
        color: '#f3f4f6',
        border: '1px solid rgba(139, 92, 246, 0.3)',
      }
    });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        "service_xpyu1qf",
        "template_ayoqcff",
        formRef.current,
        {
          publicKey: "UV3nRvWglyc8R9qar",
        }
      )
      .then(
        () => {
          setIsSending(false);
          formRef.current.reset();
          confetti({
            particleCount: 100,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#8b5cf6', '#a855f7', '#06b6d4', '#10b981']
          });
          toast.success("Message sent successfully! I'll get back to you soon.", {
            duration: 4000,
            style: {
              background: '#141420',
              color: '#f3f4f6',
              border: '1px solid rgba(16, 185, 129, 0.4)',
            }
          });
        },
        (error) => {
          setIsSending(false);
          console.error("EmailJS Error:", error);
          toast.error("Failed to send message. Please send an email directly.", {
            style: {
              background: '#141420',
              color: '#f3f4f6',
              border: '1px solid rgba(239, 68, 68, 0.4)',
            }
          });
        }
      );
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-950">
      <Toaster position="top-center" reverseOrder={false} />
      
      {/* Background glow */}
      <div className="ambient-glow top-1/4 left-1/4 w-[32rem] h-[32rem] bg-violet-600/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-6xl">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3.5 py-1.5 rounded-full">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
            Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-300">Extraordinary</span>
          </h2>
          <p className="text-gray-400 mt-4 text-base sm:text-lg">
            Have a project in mind, seeking a passionate full-stack developer, or simply want to connect? My inbox is always open.
          </p>
        </motion.div>

        {/* Dual Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Cards & Direct Reachout (Span 5) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              {/* Email Card with Copy Trigger */}
              <div className="glass-panel rounded-3xl p-6 relative group overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
                      <FiMail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-gray-400 uppercase">Direct Email</span>
                      <h4 className="text-sm font-semibold text-white break-all">{PERSONAL_INFO.email}</h4>
                    </div>
                  </div>
                  <button
                    onClick={copyEmailToClipboard}
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-violet-600/30 border border-white/5 hover:border-violet-500/40 text-gray-300 hover:text-white transition-all shrink-0 ml-2"
                    title="Copy Email"
                  >
                    {copiedEmail ? <FiCheck className="w-4 h-4 text-emerald-400" /> : <FiCopy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Location Card */}
              <div className="glass-panel rounded-3xl p-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-gray-400 uppercase">Location & Availability</span>
                  <h4 className="text-sm font-semibold text-white">India • Open to Remote & Relocation</h4>
                </div>
              </div>

              {/* Collaboration Note */}
              <div className="glass-panel rounded-3xl p-6">
                <div className="flex items-center gap-2 text-violet-400 text-xs font-mono mb-2">
                  <FiMessageSquare className="w-4 h-4" />
                  <span>Quick Response Guarantee</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  I typically respond to inquiries and collaboration proposals within 24 hours. Feel free to connect via LinkedIn as well.
                </p>
              </div>
            </div>

            {/* Social Network Links */}
            <div className="glass-panel rounded-3xl p-6">
              <span className="text-xs font-mono text-gray-400 uppercase block mb-4">Connect on Socials</span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-medium border border-white/5 transition-all"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 hover:text-white text-xs font-medium border border-blue-500/20 transition-all"
                >
                  <FaLinkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 hover:text-white text-xs font-medium border border-sky-500/20 transition-all"
                >
                  <FaTwitter className="w-4 h-4" />
                  <span>X (Twitter)</span>
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Contact Message Form (Span 7) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-8 sm:p-10 relative overflow-hidden">
              <h3 className="text-xl font-bold text-white mb-2">Send a Direct Message</h3>
              <p className="text-xs text-gray-400 mb-8">
                Fill in the details below, and EmailJS will route your note directly to my inbox.
              </p>

              <form ref={formRef} onSubmit={handleSendEmail} className="space-y-5">
                <div>
                  <label htmlFor="user_name" className="block text-xs font-mono text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="user_name"
                    name="user_name"
                    required
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3.5 rounded-xl bg-dark-900 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="user_email" className="block text-xs font-mono text-gray-300 mb-2">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    id="user_email"
                    name="user_email"
                    required
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-dark-900 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-gray-300 mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project, idea, or role opportunity..."
                    className="w-full px-4 py-3.5 rounded-xl bg-dark-900 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-violet-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <FiSend className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
