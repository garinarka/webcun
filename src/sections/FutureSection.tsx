import { useState, useEffect, useRef } from 'react';
import { futureDreams } from '@/data/future';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function FutureSection() {
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const itemsContainer = itemsRef.current;
    if (!section || !itemsContainer) return;

    // Clear previous triggers
    triggersRef.current.forEach(st => st.kill());
    triggersRef.current = [];

    // Animate items entry
    const items = itemsContainer.querySelectorAll('.future-item');
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo(items,
          { 
            opacity: 0, 
            x: -30,
          },
          { 
            opacity: 1, 
            x: 0,
            duration: 0.5, 
            stagger: 0.08,
            ease: 'power2.out'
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

  const toggleCheck = (id: number) => {
    if (checkedItems.includes(id)) {
      setCheckedItems(checkedItems.filter(item => item !== id));
    } else {
      setCheckedItems([...checkedItems, id]);
      
      // Animate check
      gsap.fromTo(`#check-${id}`,
        { scale: 0, rotation: -180 },
        { scale: 1, rotation: 0, duration: 0.4, ease: 'back.out(1.7)' }
      );
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="future" 
      className="section bg-pink-300 py-20 px-4"
    >
      <div className="max-w-2xl w-full mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-scrapbook">
              <Sparkles className="w-7 h-7 text-pink-500" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-cursive font-bold text-pink-600 mb-4">
            Our Future
          </h2>
          <p className="text-gray-600 font-cursive text-xl">
            Hal-hal yang ingin kita lakukan bersama...
          </p>
        </div>

        {/* Notebook Paper */}
        <div 
          className="bg-white rounded-xl shadow-scrapbook p-6 md:p-8"
          style={{
            backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #f3c4cf 31px, #f3c4cf 32px)',
            backgroundSize: '100% 32px',
            lineHeight: '32px',
          }}
        >
          {/* Notebook Header */}
          <div className="border-b-2 border-pink-200 pb-4 mb-6">
            <p className="font-cursive text-2xl text-pink-600 text-center">
              Our Bucket List 💕
            </p>
          </div>

          {/* Items List */}
          <div ref={itemsRef} className="space-y-1">
            {futureDreams.map((item, index) => {
              const isChecked = checkedItems.includes(item.id);
              
              return (
                <div
                  key={item.id}
                  className={`future-item flex items-center gap-4 py-2 px-3 rounded-lg cursor-pointer transition-all duration-300 hover:bg-pink-50 ${
                    isChecked ? 'opacity-60' : ''
                  }`}
                  onClick={() => toggleCheck(item.id)}
                  style={{ marginTop: index === 0 ? 0 : undefined }}
                >
                  {/* Checkbox */}
                  <div 
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isChecked 
                        ? 'bg-pink-400 border-pink-400' 
                        : 'border-pink-300 hover:border-pink-400'
                    }`}
                  >
                    {isChecked && (
                      <Check 
                        id={`check-${item.id}`}
                        className="w-4 h-4 text-white" 
                      />
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-xl">{item.emoji}</span>
                    <span className={`font-cursive text-lg transition-all duration-300 ${
                      isChecked ? 'line-through text-gray-400' : 'text-gray-700'
                    }`}>
                      {item.text}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress */}
          <div className="mt-8 pt-4 border-t-2 border-pink-200">
            <div className="flex justify-between items-center text-sm text-gray-500 mb-2">
              <span>Progress</span>
              <span>{checkedItems.length} / {futureDreams.length}</span>
            </div>
            <div className="h-3 bg-pink-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-pink-400 rounded-full transition-all duration-500"
                style={{ width: `${(checkedItems.length / futureDreams.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Footer message */}
        <div className="mt-8 text-center">
          <p className="font-cursive text-pink-600 text-xl">
            Satu per satu, kita akan mewujudkannya bersama ✨
          </p>
        </div>
      </div>
    </section>
  );
}
