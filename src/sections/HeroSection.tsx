import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Gift, Heart, Sparkles } from 'lucide-react';
import gsap from 'gsap';

export function HeroSection() {
  const { userName, setUserName, goToNextSection, audioRef, setIsMuted } = useApp();
  const [inputName, setInputName] = useState(userName);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Animate elements on mount
    const tl = gsap.timeline();
    
    tl.from('.hero-title', {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power3.out',
    })
    .from('.hero-subtitle', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5')
    .from('.hero-card', {
      opacity: 0,
      scale: 0.9,
      rotation: -5,
      duration: 0.8,
      ease: 'back.out(1.7)',
    }, '-=0.4')
    .from('.hero-input-container', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.3');

    return () => {
      tl.kill();
    };
  }, []);

  const handleStart = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    // Update name
    setUserName(inputName.trim() || 'Sayangku');
    
    // Try to play audio
    if (audioRef.current) {
      audioRef.current.muted = false;
      setIsMuted(false);
      audioRef.current.play().catch(() => {
        // Autoplay blocked, will try on user interaction
      });
    }
    
    // Animate out
    gsap.to('.hero-content', {
      opacity: 0,
      scale: 0.95,
      duration: 0.5,
      ease: 'power2.in',
      onComplete: () => {
        goToNextSection();
      },
    });
  };

  return (
    <section id="hero" className="section bg-pink-300 overflow-hidden">
      {/* Floating decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <Heart className="absolute top-20 left-[10%] w-8 h-8 text-pink-400/50 animate-float" fill="currentColor" />
        <Sparkles className="absolute top-32 right-[15%] w-6 h-6 text-pink-400/50 animate-float-slow" />
        <Heart className="absolute bottom-40 left-[20%] w-6 h-6 text-pink-400/40 animate-float" style={{ animationDelay: '1s' }} fill="currentColor" />
        <Heart className="absolute top-40 right-[25%] w-10 h-10 text-pink-400/30 animate-float-slow" style={{ animationDelay: '0.5s' }} fill="currentColor" />
        <Sparkles className="absolute bottom-32 right-[10%] w-8 h-8 text-pink-400/40 animate-float" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="hero-content relative z-10 flex flex-col items-center justify-center px-4">
        {/* Main Card */}
        <div 
          className="hero-card bg-white rounded-2xl shadow-scrapbook p-8 md:p-12 max-w-md w-full mx-4"
          style={{ transform: 'rotate(-2deg)' }}
        >
          {/* Gift Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center animate-float">
              <Gift className="w-8 h-8 text-pink-500" />
            </div>
          </div>

          {/* Title */}
          <h1 className="hero-title text-4xl md:text-5xl font-cursive font-bold text-pink-600 text-center mb-4">
            Happy Birthday
          </h1>
          
          <div className="hero-input-container">
            <p className="text-center text-gray-600 mb-4">
              A small gift from my heart to yours
            </p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-500 mb-2 text-center">
                  Kamu mau dipanggil apa, cantik?
                </label>
                <input
                  type="text"
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  placeholder="Enter your name..."
                  className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:border-pink-400 focus:outline-none text-center text-lg"
                  onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                />
              </div>
              
              <button
                onClick={handleStart}
                disabled={isAnimating}
                className="w-full py-3 bg-pink-400 text-white rounded-lg font-medium shadow-scrapbook hover:shadow-scrapbook-hover hover:bg-pink-500 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5" fill="currentColor" />
                Open Your Surprise
                <Heart className="w-5 h-5" fill="currentColor" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="hero-subtitle mt-8 flex items-center gap-3 text-pink-600/70">
          <Heart className="w-5 h-5" fill="currentColor" />
          <span className="font-cursive text-lg">Made with love</span>
          <Heart className="w-5 h-5" fill="currentColor" />
        </div>
      </div>
    </section>
  );
}
