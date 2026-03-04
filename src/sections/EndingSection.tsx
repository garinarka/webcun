import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function EndingSection() {
  const { userName, goToSection } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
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
        gsap.fromTo('.ending-content',
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }
        );
        gsap.fromTo('.ending-heart',
          { scale: 0 },
          { scale: 1, duration: 0.8, delay: 0.5, ease: 'back.out(1.7)' }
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

  const handleRestart = () => {
    gsap.to('.ending-content', {
      opacity: 0,
      y: -30,
      duration: 0.5,
      ease: 'power2.in',
      onComplete: () => {
        goToSection(0);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    });
  };

  function getYearsSince(date: Date) {
    const today = new Date();
    let years = today.getFullYear() - date.getFullYear();

    const passed =
      today.getMonth() > date.getMonth() ||
      (today.getMonth() === date.getMonth() &&
        today.getDate() >= date.getDate());

    return passed ? years : years;
  }

  return (
    <section
      ref={sectionRef}
      id="ending"
      className="section bg-pink-300 py-20 px-4"
    >
      <div className="ending-content max-w-2xl w-full mx-auto text-center">
        {/* Floating decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <Sparkles className="absolute top-20 left-[15%] w-6 h-6 text-pink-400/50 animate-float" />
          <Heart className="absolute top-32 right-[20%] w-8 h-8 text-pink-400/40 animate-float-slow" fill="currentColor" />
          <Sparkles className="absolute bottom-40 left-[20%] w-5 h-5 text-pink-400/40 animate-float" style={{ animationDelay: '1s' }} />
          <Heart className="absolute bottom-32 right-[15%] w-6 h-6 text-pink-400/30 animate-float-slow" style={{ animationDelay: '0.5s' }} fill="currentColor" />
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-scrapbook p-8 md:p-12 relative">
          {/* Big Heart */}
          <div className="ending-heart flex justify-center mb-8">
            <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center animate-heartbeat">
              <Heart className="w-14 h-14 text-pink-500" fill="currentColor" />
            </div>
          </div>

          {/* Message */}
          <h2 className="text-3xl md:text-4xl font-cursive font-bold text-pink-600 mb-6">
            {userName},
          </h2>

          <div className="space-y-4 text-gray-700 leading-relaxed mb-8">
            <p className="font-cursive text-xl">
              Makasih udah jd bagian terindah dlm hidupku.
            </p>
            <p className="font-cursive text-xl">
              Aku janji bakal selalu ada buat km, dlm suka maupun duka.
            </p>
            <p className="font-cursive text-xl">
              Kita bakal menghadapi semuanya bareng-bareng, selamanya.
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4 my-8">
            <div className="h-px bg-pink-200 flex-1 max-w-[60px]" />
            <Heart className="w-5 h-5 text-pink-300" fill="currentColor" />
            <div className="h-px bg-pink-200 flex-1 max-w-[60px]" />
          </div>

          {/* Final Message */}
          <p className="text-2xl md:text-3xl font-cursive font-bold text-pink-600 mb-2">
            I Love You Forever
          </p>
          <p className="text-gray-500 font-cursive">
            Selamat Ulang Tahun ke-{getYearsSince(new Date(2007, 3, 5))}, Sayangku ❤️
          </p>

          {/* Decorative elements */}
          <div className="absolute -top-3 -left-3">
            <Heart className="w-8 h-8 text-pink-300" fill="currentColor" />
          </div>
          <div className="absolute -bottom-3 -right-3">
            <Heart className="w-6 h-6 text-pink-300" fill="currentColor" />
          </div>
        </div>

        {/* Restart Button */}
        <button
          onClick={handleRestart}
          className="mt-10 inline-flex items-center gap-2 px-6 py-3 bg-white text-pink-600 rounded-full shadow-scrapbook hover:shadow-scrapbook-hover hover:bg-pink-50 transition-all duration-300 font-cursive text-lg"
        >
          <RotateCcw className="w-5 h-5" />
          Lagi dari Awal
        </button>

        {/* Footer */}
        <p className="mt-8 text-gray-500 text-sm">
          Made with ❤️ for {userName}
        </p>
      </div>
    </section>
  );
}
