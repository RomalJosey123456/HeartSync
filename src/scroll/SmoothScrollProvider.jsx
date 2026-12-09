import { createContext, useContext, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollContext = createContext(null);

/**
 * Industry-standard smooth scroll manager (Lenis + GSAP ScrollTrigger).
 *
 * Key architectural practices:
 * 1. Single RAF loop: GSAP's ticker drives Lenis, preventing frame drift between
 *    smooth scroll interpolation and ScrollTrigger pin/scrub calculations.
 * 2. Zero React re-renders on scroll: global progress & velocity are written to
 *    DOM CSS variables and refs rather than React state.
 * 3. Accessibility: respects prefers-reduced-motion.
 * 4. Layout stability: refreshes ScrollTrigger after fonts and images settle.
 */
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
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
    });

    lenisRef.current = lenis;

    // Sync Lenis scroll position directly to GSAP ScrollTrigger
    const handleScroll = ({ progress, velocity }) => {
      velocityRef.current = velocity;
      document.documentElement.style.setProperty(
        '--scroll-progress',
        String(progress.toFixed(4))
      );
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleScroll);

    // Drive Lenis from GSAP's single unified ticker
    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once fonts and assets have settled
    const refreshTriggers = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshTriggers);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshTriggers);
    }

    return () => {
      window.removeEventListener('load', refreshTriggers);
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
        duration: 1.2,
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
