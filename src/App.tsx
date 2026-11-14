import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Toolbox } from './components/Toolbox';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CursorDot } from './components/CursorDot';
import { ResumeModal } from './components/ResumeModal';
import { portfolioData } from './data/initialPortfolio';

export default function App() {
  const profile = portfolioData;
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div id="portfolio-app-root">
      <div className="wrap" style={{ paddingBottom: '72px' }}>
        <Navbar />
        <main>
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <Projects projects={profile.projects} />
          <Toolbox />
          <Experience experiences={profile.experiences} education={profile.education} />
          <Contact profile={profile} onOpenResume={() => setIsResumeOpen(true)} />
        </main>
        <Footer />
      </div>

      <CursorDot />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} profile={profile} />
    </div>
  );
}
