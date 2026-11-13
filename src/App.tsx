import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { TerminalModal } from './components/TerminalModal';
import { ProjectModal } from './components/ProjectModal';
import { portfolioData } from './data/initialPortfolio';
import { Project } from './types';

const STORAGE_KEY_THEME = 'portfolio_theme_mode';

export default function App() {
  const profile = portfolioData;

  // The first client render must match the prerendered HTML, so the theme starts
  // from the default and the visitor's saved preference is applied right after hydration.
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  useEffect(() => {
    let dark = false;
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEY_THEME);
      dark = savedTheme
        ? savedTheme === 'dark'
        : Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch {
      dark = false;
    }
    setIsDark(dark);
    setIsHydrated(true);
  }, []);

  // Sync dark mode class to <html> tag (index.html applies it before first paint;
  // this waits for the saved theme to load so it never overrides it with the default)
  useEffect(() => {
    if (!isHydrated) return;
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, isDark ? 'dark' : 'light');
    } catch {
      // Ignore
    }
  }, [isDark, isHydrated]);

  // Reveal sections as they scroll into view
  useEffect(() => {
    const revealTargets = document.querySelectorAll<HTMLElement>('main > section, #main-footer');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px' },
    );

    revealTargets.forEach((element) => {
      // The prerendered page is already visible. Only sections still below the fold get the
      // reveal treatment, so on-screen content doesn't vanish and fade back in on hydration.
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add('scroll-reveal');
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Global keyboard shortcut (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div id="portfolio-app-root" className="min-h-screen bg-sand-100 dark:bg-sand-950 text-sand-900 dark:text-sand-200 flex flex-col transition-colors duration-200">
      <Navbar
        profile={profile}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      <main className="grow">
        <Hero
          profile={profile}
          onOpenResume={() => setIsResumeOpen(true)}
          onSelectProject={(project) => setActiveModalProject(project)}
        />

        <About profile={profile} onOpenResume={() => setIsResumeOpen(true)} />

        <Projects
          projects={profile.projects}
          onSelectProject={(project) => setActiveModalProject(project)}
        />

        <Skills
          categories={profile.skillCategories}
          projects={profile.projects}
          onSelectProject={(project) => setActiveModalProject(project)}
        />

        <Experience experiences={profile.experiences} education={profile.education} />

        <Contact profile={profile} />
      </main>

      <Footer profile={profile} />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        profile={profile}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onSelectProject={(project) => setActiveModalProject(project)}
      />

      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        profile={profile}
        onOpenResume={() => setIsResumeOpen(true)}
        onToggleTheme={handleToggleTheme}
        onSelectProject={(project) => setActiveModalProject(project)}
      />

      <ProjectModal project={activeModalProject} onClose={() => setActiveModalProject(null)} />

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} profile={profile} />
    </div>
  );
}
