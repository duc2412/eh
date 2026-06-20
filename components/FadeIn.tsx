'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
}

export default function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  className = ''
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px 220px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    const fallbackTimer = window.setTimeout(() => setIsVisible(true), 220 + delay);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [delay]);

  return (
    <div ref={ref} className={`fade-in fade-in-${direction} ${isVisible ? 'fade-in-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}
