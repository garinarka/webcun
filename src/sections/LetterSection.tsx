import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function LetterSection() {
  const { userName } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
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
        gsap.fromTo('.letter-title',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        );
        gsap.fromTo('.envelope-container',
          { opacity: 0, scale: 0.8 },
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

  const handleOpenLetter = () => {
    if (isOpen) return;

    setIsOpen(true);

    const envelope = envelopeRef.current;
    const letter = letterRef.current;
    if (!envelope || !letter) return;

    const tl = gsap.timeline();

    // Animate envelope opening
    tl.to('.envelope-flap', {
      rotationX: 180,
      duration: 0.5,
      ease: 'power2.inOut',
      transformOrigin: 'top',
    })
      .to(envelope, {
        scale: 0.9,
        duration: 0.3,
        ease: 'power2.out',
      }, '-=0.2')
      .set(letter, { display: 'block' })
      .fromTo(letter,
        { y: 50, opacity: 0, scale: 0.9 },
        { y: -100, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
      )
      .to(letter, {
        y: 0,
        scale: 1.1,
        duration: 0.5,
        ease: 'power2.out',
      })
      .add(() => {
        setShowLetter(true);
        // Animate text lines
        gsap.fromTo('.letter-text-line',
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.15, ease: 'power2.out' }
        );
      });
  };

  return (
    <section
      ref={sectionRef}
      id="letter"
      className="section bg-pink-300 py-20 px-4"
    >
      <div className="max-w-2xl w-full mx-auto text-center">
        {/* Section Title */}
        <div className="letter-title mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-scrapbook">
              <Mail className="w-7 h-7 text-pink-500" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-cursive font-bold text-pink-600 mb-4">
            A Letter For You
          </h2>
          <p className="text-gray-600 font-cursive text-xl">
            Ada yg pgn kusampein...
          </p>
        </div>

        {/* Envelope */}
        {!showLetter && (
          <div
            ref={envelopeRef}
            className="envelope-container relative inline-block cursor-pointer"
            onClick={handleOpenLetter}
          >
            <div className="relative w-64 h-44 md:w-80 md:h-52">
              {/* Envelope Body */}
              <div className="absolute inset-0 bg-pink-400 rounded-lg shadow-scrapbook">
                {/* Envelope pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="w-full h-full" style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
                  }} />
                </div>
              </div>

              {/* Envelope Flap */}
              <div
                className="envelope-flap absolute top-0 left-0 right-0 h-1/2 bg-pink-500 rounded-t-lg"
                style={{
                  clipPath: 'polygon(0 0, 50% 60%, 100% 0)',
                  transformOrigin: 'top',
                }}
              />

              {/* Heart seal */}
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md animate-pulse">
                  <Heart className="w-6 h-6 text-pink-500" fill="currentColor" />
                </div>
              </div>

              {/* Click hint */}
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <p className="text-gray-600 font-cursive text-lg animate-bounce">
                  Click to open
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Letter Content */}
        <div
          ref={letterRef}
          className="hidden relative"
          style={{ display: showLetter ? 'block' : 'none' }}
        >
          <div className="bg-white rounded-xl p-8 md:p-12 shadow-scrapbook max-w-xl mx-auto text-left">
            {/* Letter Header */}
            <div className="letter-text-line mb-8">
              <p className="font-cursive text-2xl text-pink-600">
                My Dearest {userName},
              </p>
            </div>

            {/* Letter Body */}
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="letter-text-line">
                From the moment I met you, my world changed. Km datang ky sinar matahari
                yg menerangi tiap sudut gelap hidupku.
              </p>

              <p className="letter-text-line">
                Tiap hari bareng km adalah hadiah yang tak ternilai. Tawamu adalah musik
                favoritku, pelukanmu adalah rumahku, dan cintamu adalah kekuatanku.
              </p>

              <p className="letter-text-line">
                Aku bersyukur buat tiap momen yg kita lewati bareng. Dari tawa yg
                ceria smpe air mata yang kita bagi. Tiap detik bareng km ngajarin aku
                arti sebenarnya soal cinta.
              </p>

              <p className="letter-text-line">
                Km adalah impian yg jd kenyataan di malam-malamku yg sunyi. Aku gatau skrg
                bakal gmn klo aku ga ketemu km.
              </p>

              <p className="letter-text-line">
                Makasih udah jadi km. Makasih udah nrima aku apa adanya.
                Makasih udah cinta sm aku.
              </p>
            </div>

            {/* Letter Closing */}
            <div className="letter-text-line mt-10 text-right">
              <p className="font-cursive text-xl text-pink-600">
                Forever Yours,
              </p>
              <p className="font-cursive text-lg text-gray-600 mt-2">
                Jagaddhita ❤️
              </p>
            </div>

            {/* Decorative hearts */}
            <div className="absolute -top-4 -right-4">
              <Heart className="w-8 h-8 text-pink-300" fill="currentColor" />
            </div>
            <div className="absolute -bottom-4 -left-4">
              <Heart className="w-6 h-6 text-pink-300" fill="currentColor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
