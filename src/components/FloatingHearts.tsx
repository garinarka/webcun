import { useEffect, useState } from 'react';
import { Heart, Star, Sparkles } from 'lucide-react';

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  type: 'heart' | 'star' | 'sparkle';
  rotation: number;
}

export function FloatingHearts({ count = 15 }: { count?: number }) {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const newElements: FloatingElement[] = [];
    for (let i = 0; i < count; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 16 + Math.random() * 24,
        duration: 3 + Math.random() * 4,
        delay: Math.random() * 3,
        type: ['heart', 'star', 'sparkle'][Math.floor(Math.random() * 3)] as 'heart' | 'star' | 'sparkle',
        rotation: Math.random() * 360,
      });
    }
    setElements(newElements);
  }, [count]);

  const renderIcon = (type: string, size: number) => {
    const className = `text-pink-400/40`;
    switch (type) {
      case 'heart':
        return <Heart className={className} size={size} fill="currentColor" />;
      case 'star':
        return <Star className={className} size={size} fill="currentColor" />;
      case 'sparkle':
        return <Sparkles className={className} size={size} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute animate-float-slow"
          style={{
            left: `${el.x}%`,
            top: `${el.y}%`,
            animationDuration: `${el.duration}s`,
            animationDelay: `${el.delay}s`,
            transform: `rotate(${el.rotation}deg)`,
          }}
        >
          {renderIcon(el.type, el.size)}
        </div>
      ))}
    </div>
  );
}
