import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { STEPS, brandScale } from '../../src/docs/brand/color';

export type Theme = 'light' | 'dark';
export type BrandStyle = 'iris' | 'forest' | 'berry';

const root = () => document.documentElement;
const store = {
  get: (key: string) => { try { return localStorage.getItem(key); } catch { return null; } },
  set: (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* private mode: keep it in memory only */ } },
};

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type ViewTransitionDocument = Document & { startViewTransition?: (update: () => void) => { ready: Promise<void> } };

/**
 * Runs a visual change. With the View Transitions API the new look grows as a circle from the
 * point that was clicked. Without it (or with reduced motion) the change is instant.
 */
function withReveal(update: () => void, origin?: { x: number; y: number }) {
  const doc = document as ViewTransitionDocument;
  if (!doc.startViewTransition || reducedMotion()) { update(); return; }
  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = doc.startViewTransition(() => flushSync(update));
  transition.ready.then(() => {
    root().animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)', pseudoElement: '::view-transition-new(root)' },
    );
  }).catch(() => { /* the transition was skipped: the update itself already ran */ });
}

/** Theme, style and custom brand color of the page. Sets data-theme and data-brand on <html>, like any MyUI project. */
export function useLook() {
  const [theme, setThemeState] = useState<Theme>(() => (root().getAttribute('data-theme') === 'dark' ? 'dark' : 'light'));
  const [brand, setBrandState] = useState<BrandStyle>(() => {
    const b = root().getAttribute('data-brand');
    return b === 'forest' || b === 'berry' ? b : 'iris';
  });
  const [color, setColorState] = useState<string | null>(null);

  const setTheme = useCallback((next: Theme, origin?: { x: number; y: number }) => {
    withReveal(() => {
      root().setAttribute('data-theme', next);
      setThemeState(next);
    }, origin);
    store.set('myui-theme', next);
  }, []);

  const clearColor = () => { for (const s of STEPS) root().style.removeProperty(`--brand-color-primary-${s}`); };

  const setBrand = useCallback((next: BrandStyle, origin?: { x: number; y: number }) => {
    withReveal(() => {
      clearColor();
      if (next === 'iris') root().removeAttribute('data-brand'); else root().setAttribute('data-brand', next);
      setBrandState(next);
      setColorState(null);
    }, origin);
    store.set('myui-brand', next);
  }, []);

  /** A custom primary color: the same 12-step scale as the Brand builder. Pass null to go back to the style. */
  const setColor = useCallback((hex: string | null) => {
    clearColor();
    const result = hex ? brandScale(hex) : null;
    if (result) for (const s of STEPS) root().style.setProperty(`--brand-color-primary-${s}`, result.scale[s]);
    setColorState(result ? hex : null);
  }, []);

  return { theme, setTheme, brand, setBrand, color, setColor };
}

/** Adds .is-visible to every [data-reveal] element when it scrolls into view. One observer for the page. */
export function useReveal() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Counts from 0 to `value` once, when the element is in view. Shows the end value right away with reduced motion. */
export function useCountUp(value: number, ref: RefObject<HTMLElement | null>) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || value === 0 || reducedMotion() || !('IntersectionObserver' in window)) return;
    setShown(0);
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1100);
        setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value, ref]);
  return shown;
}

/**
 * Pointer position as CSS variables on the element: --px and --py from -1 to 1 (for tilt and parallax)
 * and --mx and --my in pixels (for a spotlight). Only moves when the user moves the pointer.
 */
export function usePointerVars<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !window.matchMedia('(hover: hover)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
        el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
      });
    };
    const onLeave = () => { el.style.setProperty('--px', '0'); el.style.setProperty('--py', '0'); };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => { el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave); cancelAnimationFrame(frame); };
  }, []);
  return ref;
}

/** True when the page is scrolled down, for the header shadow. */
export function useScrolled(offset = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);
  return scrolled;
}
