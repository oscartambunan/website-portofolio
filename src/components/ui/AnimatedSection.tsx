'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/lib/hooks/useReducedMotion';

export type RevealVariant = 'fade-in' | 'fade-up' | 'blur' | 'clip-up' | 'clip-left';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  variant?: RevealVariant;
}

export default function AnimatedSection({
  children,
  className = '',
  id,
}: AnimatedSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldAnimate = !prefersReducedMotion;

  useEffect(() => {
    if (!shouldAnimate) return;

    const element = sectionRef.current;
    if (!element) return;

    const reveal = () => setIsVisible(true);

    const checkInView = () => {
      const rect = element.getBoundingClientRect();
      // Reveal when section enters bottom 92% of viewport OR has already been scrolled past
      if (rect.top < window.innerHeight * 0.92) {
        reveal();
        return true;
      }
      return false;
    };

    if (checkInView()) return;

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
                reveal();
                observer?.disconnect();
              }
            },
            {
              rootMargin: '0px 0px -6% 0px',
              threshold: 0,
            }
          )
        : null;

    if (observer) observer.observe(element);

    const onScroll = () => {
      if (checkInView()) {
        observer?.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [shouldAnimate]);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-inview={!shouldAnimate || isVisible ? 'true' : 'false'}
      className={`${className} reveal-section`}
    >
      {children}
    </section>
  );
}
