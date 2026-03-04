import { useState, useEffect, useRef } from 'react';
import { quotes, type Quote } from '@/data/quotes';
import { Modal } from '@/components/Modal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote as QuoteIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function QuotesSection() {
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const quotesRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const quotesContainer = quotesRef.current;
    if (!section || !quotesContainer) return;

    // Clear previous triggers
    triggersRef.current.forEach(st => st.kill());
    triggersRef.current = [];

    // Animate quotes entry
    const quoteCards = quotesContainer.querySelectorAll('.quote-card');
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo(quoteCards,
          { 
            opacity: 0, 
            scale: 0.5,
            y: 50 
          },
          { 
            opacity: 1, 
            scale: 1,
            y: 0,
            duration: 0.6, 
            stagger: 0.08,
            ease: 'back.out(1.4)'
          }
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

  // Floating animation for quotes
  useEffect(() => {
    const cards = document.querySelectorAll('.quote-float');
    cards.forEach((card, index) => {
      gsap.to(card, {
        y: '+=10',
        duration: 2 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.3,
      });
    });
  }, []);

  const getSizeClasses = (size: string) => {
    switch (size) {
      case 'small':
        return 'text-sm max-w-[180px]';
      case 'large':
        return 'text-lg max-w-[280px]';
      default:
        return 'text-base max-w-[220px]';
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="quotes" 
      className="section bg-pink-300 py-20 px-4 overflow-hidden"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-scrapbook">
              <QuoteIcon className="w-7 h-7 text-pink-500" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-cursive font-bold text-pink-600 mb-4">
            Words of Love
          </h2>
          <p className="text-gray-600 font-cursive text-xl">
            Kata-kata yang menggambarkan perasaanku...
          </p>
        </div>

        {/* Floating Quotes */}
        <div 
          ref={quotesRef}
          className="relative min-h-[700px] md:min-h-[800px]"
        >
          {quotes.map((quote) => (
            <div
              key={quote.id}
              className={`quote-card quote-float absolute cursor-pointer ${getSizeClasses(quote.size)}`}
              style={{
                left: quote.position.x,
                top: quote.position.y,
                transform: `rotate(${quote.rotation}deg)`,
                zIndex: 10 + quote.id,
              }}
              onClick={() => setSelectedQuote(quote)}
            >
              <p className="font-cursive text-gray-700 leading-snug line-clamp-3">
                "{quote.text}"
              </p>
              <p className="text-xs text-pink-500 mt-2 font-medium">
                — {quote.author}
              </p>
            </div>
          ))}
        </div>

        {/* Click hint */}
        <p className="text-center text-gray-500 text-sm mt-8 font-cursive">
          Click any quote to read more
        </p>
      </div>

      {/* Quote Modal */}
      <Modal
        isOpen={!!selectedQuote}
        onClose={() => setSelectedQuote(null)}
        title={selectedQuote?.author}
      >
        {selectedQuote && (
          <div className="text-center py-4">
            <QuoteIcon className="w-10 h-10 text-pink-300 mx-auto mb-4" />
            <p className="text-xl font-cursive text-gray-700 leading-relaxed mb-6">
              "{selectedQuote.text}"
            </p>
            <div className="text-sm text-gray-500">
              <p>— {selectedQuote.author}</p>
              <p className="text-pink-400 mt-1">{selectedQuote.source}</p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
