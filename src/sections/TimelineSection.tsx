import { useEffect, useRef } from 'react';
import { timelineEvents } from '@/data/timeline';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const timeline = timelineRef.current;
    if (!section || !timeline) return;

    // Clear previous triggers
    triggersRef.current.forEach(st => st.kill());
    triggersRef.current = [];

    // Animate timeline line
    const line = timeline.querySelector('.timeline-line');
    if (line) {
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top 60%',
        onEnter: () => {
          gsap.fromTo(line, 
            { scaleY: 0 },
            { scaleY: 1, duration: 1.5, ease: 'power2.out', transformOrigin: 'top' }
          );
        },
        once: true,
      });
      triggersRef.current.push(st);
    }

    // Animate each event
    const events = timeline.querySelectorAll('.timeline-event');
    events.forEach((event, index) => {
      const st = ScrollTrigger.create({
        trigger: event,
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo(event,
            { 
              opacity: 0, 
              x: index % 2 === 0 ? -50 : 50,
              scale: 0.9 
            },
            { 
              opacity: 1, 
              x: 0, 
              scale: 1,
              duration: 0.8, 
              ease: 'back.out(1.4)',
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
      id="timeline" 
      className="section bg-pink-300 py-20 px-4"
    >
      <div className="max-w-4xl w-full mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cursive font-bold text-pink-600 mb-4">
            Our Story
          </h2>
          <p className="text-gray-600 font-cursive text-xl">
            Perjalanan love-hate relationship kita...
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Center Line */}
          <div className="timeline-line absolute left-1/2 top-0 bottom-0 w-1 bg-white/50 -translate-x-1/2 hidden md:block" />
          
          {/* Mobile Line */}
          <div className="timeline-line absolute left-4 top-0 bottom-0 w-1 bg-white/50 md:hidden" />

          {/* Events */}
          <div className="space-y-12 md:space-y-16">
            {timelineEvents.map((event) => (
              <div 
                key={event.id}
                className={`timeline-event relative flex items-center ${
                  event.side === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Content Card */}
                <div className={`flex-1 ${event.side === 'left' ? 'md:pr-12 md:text-right' : 'md:pl-12'} pl-12`}>
                  <div 
                    className="bg-white rounded-xl p-6 shadow-scrapbook inline-block max-w-sm"
                    style={{ 
                      transform: `rotate(${event.side === 'left' ? -2 : 2}deg)`,
                    }}
                  >
                    <div className={`flex items-center gap-2 mb-2 ${event.side === 'left' ? 'md:justify-end' : ''}`}>
                      <span className="text-2xl">{event.emoji}</span>
                      <span className="text-sm text-pink-500 font-medium">{event.date}</span>
                    </div>
                    <h3 className="text-xl font-cursive font-bold text-gray-800 mb-2">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-pink-500 rounded-full border-4 border-white shadow-md md:-translate-x-1/2" />

                {/* Empty space for other side */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
