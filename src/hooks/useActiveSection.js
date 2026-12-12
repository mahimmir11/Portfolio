import { useCallback, useEffect, useRef, useState } from 'react';

export function useActiveSection(sectionIds, key) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'hero');
  const lockUntilRef = useRef(0);

  const lockActiveSection = useCallback((id) => {
    setActiveId(id);
    lockUntilRef.current = Date.now() + 800;
  }, []);

  useEffect(() => {
    const updateActive = () => {
      if (Date.now() < lockUntilRef.current) return;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom && sectionIds.includes('contact')) {
        setActiveId('contact');
        return;
      }

      const threshold = 130;
      let current = sectionIds[0] || 'hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id;
        }
      }

      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [sectionIds, key]);

  return [activeId, lockActiveSection];
}
