'use client';

import { useState, useEffect } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || '');
  const sectionIdsKey = sectionIds.join(',');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const ids = sectionIdsKey ? sectionIdsKey.split(',') : [];
    if (ids.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const next = entry.target.id;
            setActiveSection((prev) => (prev === next ? prev : next));
          }
        }
      },
      {
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0,
      }
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [sectionIdsKey]);

  return activeSection;
}
