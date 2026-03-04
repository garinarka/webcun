import { useEffect, useRef } from 'react';
import { songs } from '@/data/songs';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Music, ExternalLink, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function MusicSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const songsRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const songsContainer = songsRef.current;
    if (!section || !songsContainer) return;

    // Clear previous triggers
    triggersRef.current.forEach(st => st.kill());
    triggersRef.current = [];

    // Animate songs entry
    const songItems = songsContainer.querySelectorAll('.song-item');
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo(songItems,
          { 
            opacity: 0, 
            x: -50,
            rotation: -5 
          },
          { 
            opacity: 1, 
            x: 0,
            rotation: 0,
            duration: 0.6, 
            stagger: 0.1,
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

  return (
    <section 
      ref={sectionRef}
      id="music" 
      className="section bg-pink-300 py-20 px-4"
    >
      <div className="max-w-2xl w-full mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-scrapbook">
              <Music className="w-7 h-7 text-pink-500" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-cursive font-bold text-pink-600 mb-4">
            My Playlist
          </h2>
          <p className="text-gray-600 font-cursive text-xl">
            Lagu-lagu yang mengingatkanku padamu...
          </p>
        </div>

        {/* Songs List */}
        <div ref={songsRef} className="space-y-4">
          {songs.map((song, index) => (
            <div
              key={song.id}
              className="song-item bg-white rounded-xl p-4 shadow-scrapbook hover:shadow-scrapbook-hover transition-all duration-300 hover:scale-[1.02] cursor-pointer group"
              style={{ transform: `rotate(${(index % 2 === 0 ? -1 : 1)}deg)` }}
              onClick={() => song.spotifyUrl && window.open(song.spotifyUrl, '_blank')}
            >
              <div className="flex items-center gap-4">
                {/* Song Number */}
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-pink-500 font-bold text-sm">{song.id}</span>
                </div>
                
                {/* Song Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-cursive text-xl text-gray-800 group-hover:text-pink-600 transition-colors">
                    {song.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {song.artist}
                  </p>
                  <p className="text-xs text-pink-400 mt-1 italic">
                    {song.description}
                  </p>
                </div>
                
                {/* Emoji */}
                <div className="text-2xl">
                  {song.emoji}
                </div>
                
                {/* Link Icon */}
                {song.spotifyUrl && (
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-5 h-5 text-pink-400" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer message */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full">
            <Heart className="w-5 h-5 text-pink-500 animate-pulse" fill="currentColor" />
            <span className="font-cursive text-pink-600">
              Setiap lagu punya cerita kita
            </span>
            <Heart className="w-5 h-5 text-pink-500 animate-pulse" fill="currentColor" />
          </div>
        </div>
      </div>
    </section>
  );
}
