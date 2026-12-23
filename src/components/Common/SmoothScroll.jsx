import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates Lenis smooth scrolling on a single GSAP ticker loop.
 * - Native touch scrolling preserved on mobile.
 * - Disabled automatically for prefers-reduced-motion.
 * - Proper cleanup and anchor offset handling.
 */
export default function SmoothScroll({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    if (prefersReduced || isTouch) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      prevent: (node) => Boolean(node?.closest?.('[data-lenis-prevent], [role="dialog"]')),
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Handle hash anchor clicks smoothly with header offset
    const onAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -64, duration: 0.9 });
      window.history.replaceState(null, '', hash);
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // Reset scroll cleanly when navigating between routes
  useEffect(() => {
    if (window.__lenis && !window.location.hash) {
      window.__lenis.scrollTo(0, { immediate: true });
    }
    const timer = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(timer);
  }, [pathname]);

  return children;
}
