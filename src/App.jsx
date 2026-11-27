import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutBento from "./components/AboutBento";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import ExperienceTimeline from "./components/ExperienceTimeline";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import ResumeModal from "./components/ResumeModal";

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const handleOpenResume = () => setIsResumeModalOpen(true);
  const handleCloseResume = () => setIsResumeModalOpen(false);

  return (
    <div className="relative min-h-screen bg-dark-950 text-gray-100 flex flex-col selection:bg-violet-600 selection:text-white">
      {/* High precision custom cursor on desktop */}
      <CustomCursor />

      {/* Modern floating glass navigation dock */}
      <Navbar onOpenResume={handleOpenResume} />

      {/* Main Page Sections */}
      <main className="flex-grow">
        <Hero onOpenResume={handleOpenResume} />
        <AboutBento onOpenResume={handleOpenResume} />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceTimeline />
        <ContactSection />
      </main>

      {/* Modern Footer */}
      <Footer />

      {/* Recruiter-friendly interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={handleCloseResume}
      />
    </div>
  );
}
