import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

interface AppContextType {
  // User's name (personalization)
  userName: string;
  setUserName: (name: string) => void;

  // Current section index
  currentSection: number;
  setCurrentSection: (index: number) => void;

  // Navigation
  goToNextSection: () => void;
  goToPrevSection: () => void;
  goToSection: (index: number) => void;

  // Audio state
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  toggleMute: () => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;

  // Total sections
  totalSections: number;
  sectionIds: string[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const sectionIds = [
  'hero',
  'timeline',
  'gallery',
  'letter',
  'quotes',
  'music',
  'inside-jokes',
  'reasons',
  'future',
  'ending'
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userName, setUserName] = useState<string>('Sayangku');
  const [currentSection, setCurrentSection] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => {
      const newMuted = !prev;
      if (audioRef.current) {
        audioRef.current.muted = newMuted;
        if (!newMuted && audioRef.current.paused) {
          audioRef.current.play().catch(() => {
            // Autoplay blocked, user needs to interact first
          });
        }
      }
      return newMuted;
    });
  }, []);

  const goToSection = useCallback((index: number) => {
    if (index >= 0 && index < sectionIds.length) {
      setCurrentSection(index);
      const element = document.getElementById(sectionIds[index]);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const goToNextSection = useCallback(() => {
    goToSection(currentSection + 1);
  }, [currentSection, goToSection]);

  const goToPrevSection = useCallback(() => {
    goToSection(currentSection - 1);
  }, [currentSection, goToSection]);

  return (
    <AppContext.Provider
      value={{
        userName,
        setUserName,
        currentSection,
        setCurrentSection,
        goToNextSection,
        goToPrevSection,
        goToSection,
        isMuted,
        setIsMuted,
        toggleMute,
        audioRef,
        totalSections: sectionIds.length,
        sectionIds,
      }}
    >
      {children}
      {/* Background music audio element */}
      <audio
        ref={audioRef}
        loop
        muted={isMuted}
        src="/assets/audio/soundtrack.mp3"
      />
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
