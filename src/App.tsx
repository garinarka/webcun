import { useEffect } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { Navigation } from '@/components/Navigation';
import { FloatingHearts } from '@/components/FloatingHearts';
import { HeroSection } from '@/sections/HeroSection';
import { TimelineSection } from '@/sections/TimelineSection';
import { GallerySection } from '@/sections/GallerySection';
import { LetterSection } from '@/sections/LetterSection';
import { QuotesSection } from '@/sections/QuotesSection';
import { MusicSection } from '@/sections/MusicSection';
import { InsideJokesSection } from '@/sections/InsideJokesSection';
import { ReasonsSection } from '@/sections/ReasonsSection';
import { FutureSection } from '@/sections/FutureSection';
import { EndingSection } from '@/sections/EndingSection';
import './App.css';

// Main App Content Component
function AppContent() {
  const { setCurrentSection, sectionIds } = useApp();

  // Track scroll position to update current section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollPosition >= sectionTop) {
            setCurrentSection(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setCurrentSection, sectionIds]);

  return (
    <div className="relative">
      {/* Floating background decorations */}
      <FloatingHearts count={20} />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <TimelineSection />
        <GallerySection />
        <LetterSection />
        <QuotesSection />
        <MusicSection />
        <InsideJokesSection />
        <ReasonsSection />
        <FutureSection />
        <EndingSection />
      </main>
    </div>
  );
}

// Root App Component
function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
