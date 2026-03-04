import { useState, useEffect, useRef } from 'react';
import { reasons } from '@/data/reasons';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ReasonsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Clear previous triggers
    triggersRef.current.forEach(st => st.kill());
    triggersRef.current = [];

    // Animate section entry
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo('.reasons-title',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        );
        gsap.fromTo('.reason-card-container',
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.8, delay: 0.3, ease: 'back.out(1.7)' }
        );
      },
      once: true,
    });
    triggersRef.current.push(st);

    return () => {
      triggersRef.current.forEach(st => st.kill());
      triggersRef.current = [];
    };
  }, []);

  const goToNext = () => {
    if (isAnimating || currentIndex >= reasons.length - 1) return;
    
    setIsAnimating(true);
    const card = cardRef.current;
    if (!card) return;

    gsap.to(card, {
      x: -100,
      opacity: 0,
      rotation: -10,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        setCurrentIndex(prev => prev + 1);
        gsap.fromTo(card,
          { x: 100, opacity: 0, rotation: 10 },
          { 
            x: 0, 
            opacity: 1, 
            rotation: (currentIndex + 1) % 2 === 0 ? -2 : 2,
            duration: 0.4, 
            ease: 'back.out(1.4)',
            onComplete: () => setIsAnimating(false)
          }
        );
      },
    });
  };

  const goToPrev = () => {
    if (isAnimating || currentIndex <= 0) return;
    
    setIsAnimating(true);
    const card = cardRef.current;
    if (!card) return;

    gsap.to(card, {
      x: 100,
      opacity: 0,
      rotation: 10,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        setCurrentIndex(prev => prev - 1);
        gsap.fromTo(card,
          { x: -100, opacity: 0, rotation: -10 },
          { 
            x: 0, 
            opacity: 1, 
            rotation: (currentIndex - 1) % 2 === 0 ? -2 : 2,
            duration: 0.4, 
            ease: 'back.out(1.4)',
            onComplete: () => setIsAnimating(false)
          }
        );
      },
    });
  };

  const currentReason = reasons[currentIndex];

  return (
    <section 
      ref={sectionRef}
      id="reasons" 
      className="section bg-pink-300 py-20 px-4"
    >
      <div className="max-w-xl w-full mx-auto">
        {/* Section Title */}
        <div className="reasons-title text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-scrapbook">
              <Heart className="w-7 h-7 text-pink-500" fill="currentColor" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-cursive font-bold text-pink-600 mb-4">
            Why I Love You
          </h2>
          <p className="text-gray-600 font-cursive text-xl">
            Alasan-alasan yang bikin aku sayang kamu...
          </p>
        </div>

        {/* Card Stack */}
        <div className="reason-card-container relative">
          {/* Background cards (stack effect) */}
          <div 
            className="absolute inset-0 bg-white rounded-2xl shadow-scrapbook"
            style={{ transform: 'translateY(8px) rotate(2deg)' }}
          />
          <div 
            className="absolute inset-0 bg-white rounded-2xl shadow-scrapbook"
            style={{ transform: 'translateY(4px) rotate(-1deg)' }}
          />
          
          {/* Main Card */}
          <div
            ref={cardRef}
            className="relative bg-white rounded-2xl p-8 md:p-10 shadow-scrapbook min-h-[280px] flex flex-col"
            style={{ transform: `rotate(${currentIndex % 2 === 0 ? -2 : 2}deg)` }}
          >
            {/* Counter */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm text-pink-400 font-medium">
                Reason {currentIndex + 1}
              </span>
              <span className="text-sm text-gray-400">
                {currentIndex + 1} / {reasons.length}
              </span>
            </div>
            
            {/* Content */}
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <span className="text-5xl mb-4">{currentReason.emoji}</span>
              <p className="text-xl md:text-2xl font-cursive text-gray-700 leading-relaxed">
                {currentReason.text}
              </p>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-6">
              <div className="h-2 bg-pink-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-pink-400 rounded-full transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / reasons.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={goToPrev}
            disabled={currentIndex === 0 || isAnimating}
            className="p-3 bg-white rounded-full shadow-scrapbook hover:shadow-scrapbook-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 text-pink-500" />
          </button>
          
          <div className="flex gap-2">
            {reasons.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating && index !== currentIndex) {
                    setIsAnimating(true);
                    const card = cardRef.current;
                    if (card) {
                      gsap.to(card, {
                        opacity: 0,
                        scale: 0.9,
                        duration: 0.2,
                        onComplete: () => {
                          setCurrentIndex(index);
                          gsap.fromTo(card,
                            { opacity: 0, scale: 0.9 },
                            { 
                              opacity: 1, 
                              scale: 1,
                              duration: 0.3,
                              onComplete: () => setIsAnimating(false)
                            }
                          );
                        },
                      });
                    }
                  }
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-pink-500 w-6' : 'bg-pink-200 hover:bg-pink-300'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={goToNext}
            disabled={currentIndex === reasons.length - 1 || isAnimating}
            className="p-3 bg-white rounded-full shadow-scrapbook hover:shadow-scrapbook-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="w-6 h-6 text-pink-500" />
          </button>
        </div>
      </div>
    </section>
  );
}
