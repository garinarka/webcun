import { useState, useEffect, useRef } from 'react';
import { Lightbox } from '@/components/Lightbox';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Camera } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Placeholder images - in real usage, these would be actual photos
const galleryImages = [
  { id: 1, src: '/assets/image/1.jpeg', caption: 'ky bocil', rotation: -8 },
  { id: 2, src: '/assets/image/2.jpeg', caption: 'baddie gw', rotation: 5 },
  { id: 3, src: '/assets/image/3.jpeg', caption: 'glowing bgt', rotation: -3 },
  { id: 4, src: '/assets/image/4.jpeg', caption: 'udah cakep neng', rotation: 7 },
  { id: 5, src: '/assets/image/5.jpeg', caption: 'smilee', rotation: -5 },
  { id: 6, src: '/assets/image/6.jpeg', caption: 'heppiii', rotation: 4 },
  { id: 7, src: '/assets/image/7.jpeg', caption: 'ukhtiii', rotation: -2 },
  { id: 8, src: '/assets/image/8.jpeg', caption: 'ngrayain streak segitunya', rotation: 6 },
  { id: 9, src: '/assets/image/9.jpeg', caption: 'aura bocah nakalnya kuat bgt', rotation: -4 },
  { id: 10, src: '/assets/image/10.jpeg', caption: 'anjayy fotbar nich', rotation: 3 },
  { id: 11, src: '/assets/image/11.jpeg', caption: 'anak senja', rotation: -6 },

];

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const gallery = galleryRef.current;
    if (!section || !gallery) return;

    // Clear previous triggers
    triggersRef.current.forEach(st => st.kill());
    triggersRef.current = [];

    // Animate gallery items
    const items = gallery.querySelectorAll('.gallery-item');
    items.forEach((item, index) => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top 60%',
        onEnter: () => {
          gsap.fromTo(item,
            {
              opacity: 0,
              scale: 0.5,
              rotation: (Math.random() - 0.5) * 30,
              x: (Math.random() - 0.5) * 200,
              y: (Math.random() - 0.5) * 200,
            },
            {
              opacity: 1,
              scale: 1,
              rotation: galleryImages[index]?.rotation || 0,
              x: 0,
              y: 0,
              duration: 0.8,
              ease: 'back.out(1.7)',
              delay: index * 0.1
            }
          );
        },
        once: true,
      });
      triggersRef.current.push(st);
    });

    return () => {
      triggersRef.current.forEach(st => st.kill());
      triggersRef.current = [];
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="section bg-pink-300 py-20 px-4"
    >
      <div className="max-w-5xl w-full mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-scrapbook">
              <Camera className="w-7 h-7 text-pink-500" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-cursive font-bold text-pink-600 mb-4">
            My Collection of Memories
          </h2>
          <p className="text-gray-600 font-cursive text-xl">
            Aku ada banyak foto-fotomu, masing-masing punya cerita sendiri...
          </p>
        </div>

        {/* Scrapbook Gallery */}
        <div
          ref={galleryRef}
          className="relative min-h-[600px] md:min-h-[700px]"
        >
          {galleryImages.map((image, index) => {
            // Calculate scattered positions
            const ROW_HEIGHT = 340; // px, aman buat polaroid 200–220px + caption

            // posisi dasar untuk 1 baris (6 foto)
            const basePositions = [
              { top: 0, left: '5%' },
              { top: 30, right: '10%' },
              { top: 120, left: '15%' },
              { top: 150, right: '5%' },
              { top: 260, left: '8%' },
              { top: 240, right: '15%' },
            ];

            // hitung batch / baris
            const batch = Math.floor(index / basePositions.length);

            // ambil posisi dasar
            const base = basePositions[index % basePositions.length];

            // posisi final
            const pos = {
              ...base,
              top: base.top + batch * ROW_HEIGHT,
            };

            return (
              <div
                key={image.id}
                className="gallery-item absolute cursor-pointer"
                style={{
                  ...pos,
                  transform: `rotate(${image.rotation}deg)`,
                  zIndex: 10 + index,
                }}
                onClick={() => setSelectedImage(image)}
              >
                <div className="polaroid bg-white p-3 pb-8 shadow-scrapbook hover:shadow-scrapbook-hover transition-all duration-300 hover:scale-105 hover:rotate-0 max-w-[180px] md:max-w-[220px]">
                  <img
                    src={image.src}
                    alt={image.caption}
                    className="w-full h-auto object-cover rounded"
                    loading="lazy"
                  />
                  <p className="mt-3 text-center font-cursive text-pink-600 text-lg">
                    {image.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Click hint */}
        <p className="text-center text-gray-500 text-sm mt-8 font-cursive">
          Click any photo to view larger
        </p>
      </div>

      {/* Lightbox */}
      <Lightbox
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
      >
        {selectedImage && (
          <div className="bg-white p-4 pb-8 rounded-lg shadow-2xl max-w-2xl">
            <img
              src={selectedImage.src}
              alt={selectedImage.caption}
              className="w-full h-auto rounded"
            />
            <p className="mt-4 text-center font-cursive text-pink-600 text-2xl">
              {selectedImage.caption}
            </p>
          </div>
        )}
      </Lightbox>
    </section>
  );
}
