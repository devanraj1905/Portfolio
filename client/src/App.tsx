import { useEffect, useState } from 'react';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { CustomCursor } from './components/ui/CustomCursor';
import { Education } from './components/sections/Education';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Navbar } from './components/layout/Navbar';
import { Projects } from './components/sections/Projects';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Skills } from './components/sections/Skills';
import { TechMarquee } from './components/sections/TechMarquee';
import { NAV_ITEMS } from './data/portfolio';
import { notifyPortfolioVisit } from './services/visitService';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    void notifyPortfolioVisit();
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#080B0A] font-sans text-zinc-100 antialiased selection:bg-emerald-400/30 selection:text-emerald-200">
      <ScrollProgress />
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#04130D]"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" className="overflow-x-clip">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
