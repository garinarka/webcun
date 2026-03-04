import { useState, useEffect, useRef } from 'react';
import { insideJokes } from '@/data/jokes';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Laugh, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function InsideJokesSection() {
  const [revealedJokes, setRevealedJokes] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const jokesRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const jokesContainer = jokesRef.current;
    if (!section || !jokesContainer) return;

    triggersRef.current.forEach(st => st.kill());
    triggersRef.current = [];

    const jokeItems = jokesContainer.querySelectorAll('.joke-item');

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo(
          jokeItems,
          { opacity: 0, scale: 0.8, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.7)',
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

  const revealJoke = (id: number) => {
    if (revealedJokes.includes(id)) return;

    setRevealedJokes(prev => [...prev, id]);

    gsap.fromTo(
      `#joke-punchline-${id}`,
      { opacity: 0, y: -10, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.7)' }
    );
  };

  const positions = [
    { top: '0%', left: '5%' },
    { top: '8%', right: '5%' },
    { top: '30%', left: '10%' },
    { top: '35%', right: '8%' },
    { top: '58%', left: '3%' },
    { top: '65%', right: '12%' },
  ];

  return (
    <section
      ref={sectionRef}
      id="inside-jokes"
      className="section bg-pink-300 py-20 px-4"
    >
      <div className="max-w-3xl w-full mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-scrapbook animate-wiggle">
              <Laugh className="w-7 h-7 text-pink-500" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-cursive font-bold text-pink-600 mb-4">
            Inside Jokes
          </h2>
          <p className="text-gray-600 font-cursive text-xl">
            Hal-hal lucu yg cm kita yg ngerti 😄
          </p>
        </div>

        {/* Jokes */}
        <div
          ref={jokesRef}
          className="relative md:min-h-[650px] flex flex-col gap-6 md:block"
        >
          {insideJokes.map((joke, index) => {
            const pos = positions[index % positions.length];
            const rotation =
              (index % 2 === 0 ? -3 : 3) + (Math.random() * 2 - 1);
            const isRevealed = revealedJokes.includes(joke.id);

            return (
              <div
                key={joke.id}
                className="joke-item md:absolute"
                style={{
                  ...(pos as React.CSSProperties),
                  transform: `rotate(${rotation}deg)`,
                  zIndex: 10 + index,
                }}
              >
                <div
                  className={`bg-white rounded-2xl p-5 shadow-scrapbook cursor-pointer transition-all duration-300 hover:shadow-scrapbook-hover hover:scale-105 w-full max-w-[280px] mx-auto ${isRevealed ? 'ring-2 ring-pink-300' : ''
                    }`}
                  onClick={() => revealJoke(joke.id)}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{joke.emoji}</span>
                    <div>
                      <p className="font-cursive text-lg text-gray-700">
                        {joke.setup}
                      </p>

                      <div
                        id={`joke-punchline-${joke.id}`}
                        className={`mt-3 pt-3 border-t border-pink-100 transition-all duration-300 ${isRevealed
                          ? 'opacity-100'
                          : 'opacity-0 h-0 overflow-hidden'
                          }`}
                      >
                        <p className="text-pink-600 font-cursive text-lg">
                          {joke.punchline}
                        </p>
                      </div>

                      {!isRevealed && (
                        <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          Click to reveal
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="font-cursive text-pink-600 text-xl animate-pulse">
            Kamu lucu banget sih! 😝
          </p>
        </div>
      </div>
    </section>
  );
}
