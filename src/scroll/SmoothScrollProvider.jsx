import { createContext, useContext, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const SmoothScrollContext = createContext(null);

export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const velocityRef = useRef(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const handleScroll = ({ progress, velocity }) => {
      velocityRef.current = velocity;
      document.documentElement.style.setProperty(
        '--scroll-progress',
        String(progress.toFixed(4))
      );
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleScroll);

    // Fallback native scroll tracker for touch devices so progress & marquee velocity stay live
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    const handleNativeTouchScroll = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      lastTime = now;

      if (Math.abs(velocityRef.current) < 0.05 && Math.abs(dy) > 0) {
        velocityRef.current = (dy / dt) * 18;
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      document.documentElement.style.setProperty(
        '--scroll-progress',
        String(progress.toFixed(4))
      );
    };
    window.addEventListener('scroll', handleNativeTouchScroll, { passive: true });

    const tick = (time) => {
      lenis.raf(time * 1000);
      // Gently decay fallback touch velocity when finger stops
      velocityRef.current *= 0.94;
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshTriggers = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshTriggers);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshTriggers);
    }

    return () => {
      window.removeEventListener('load', refreshTriggers);
      window.removeEventListener('scroll', handleNativeTouchScroll);
      gsap.ticker.remove(tick);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target, options = {}) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: 0,
        duration: 1.1,
        ...options,
      });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ lenisRef, velocityRef, scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used within SmoothScrollProvider');
  }
  return ctx;
}
