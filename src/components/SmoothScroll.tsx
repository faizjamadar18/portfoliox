import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";
import Lenis from "lenis";

export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = useLocation({ select: (loc) => loc.pathname });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.2,
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;
    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Freeze smooth scrolling while a modal/dialog locks page scroll
    // (dispatched by e.g. ProjectCard), so the page behind the dialog can't
    // keep scrolling underneath the overlay.
    const lockScroll = () => lenis.stop();
    const unlockScroll = () => lenis.start();
    window.addEventListener("scroll-lock", lockScroll);
    window.addEventListener("scroll-unlock", unlockScroll);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener("scroll-lock", lockScroll);
      window.removeEventListener("scroll-unlock", unlockScroll);
    };
  }, []);

  // Sync Lenis to the browser's restored scroll position on route transitions
  // so scroll inertia from the previous route doesn't override scrollRestoration.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const id = requestAnimationFrame(() => {
      lenis.resize();
      lenis.scrollTo(window.scrollY, { immediate: true });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
