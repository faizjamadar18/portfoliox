import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import Lenis from "lenis";

export function SmoothScroll() {
  const router = useRouter();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.2,
      touchMultiplier: 2,
      stopInertiaOnNavigate: true,
    });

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

    const resetInertia = () => {
      if (lenis.isStopped) return;
      lenis.stop();
      lenis.start();
    };

    // Stop any active Lenis inertia before a route transition so lenis.raf
    // cannot overwrite window.scrollY back to the previous page's position.
    const unsubBeforeLoad = router.subscribe("onBeforeLoad", ({ pathChanged }) => {
      if (pathChanged) {
        resetInertia();
      }
    });

    // Sync Lenis immediately after TanStack Router's scrollRestoration runs
    // in onRendered (top: 0 on forward links, restored position on Back/Forward).
    let resizeRaf = 0;
    const unsubRendered = router.subscribe("onRendered", ({ pathChanged }) => {
      if (!pathChanged) return;
      resetInertia();
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
      lenis.resize();
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        lenis.resize();
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      unsubBeforeLoad();
      unsubRendered();
      lenis.destroy();
      window.removeEventListener("scroll-lock", lockScroll);
      window.removeEventListener("scroll-unlock", unlockScroll);
    };
  }, [router]);

  return null;
}
