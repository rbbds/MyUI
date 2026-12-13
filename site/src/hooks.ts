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

/**
 * Sets data-revealed on every [data-reveal] element when it scrolls into view. One observer for the page.
 * An attribute and not a class: React rewrites className when a component changes its own classes
 * (for example the marquee when you pause it), and a class set here would be lost, so the block would disappear.
 */
export function useReveal() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.setAttribute('data-revealed', '')); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.setAttribute('data-revealed', ''); io.unobserve(e.target); }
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

type TiltPermission = { requestPermission?: () => Promise<'granted' | 'denied'> };

/**
 * Phones and tablets have no pointer to follow. This sets the same --px and --py (from -1 to 1) on the element from:
 * 1. the scroll position: always, it needs no permission;
 * 2. the tilt of the device, when the browser gives it. Android gives it right away. iOS only gives it after the
 *    visitor says yes to a system question, and that question may only be asked after a press. So on iOS `ask`
 *    is true until then, and the page shows a button that calls `start`.
 * The element gets data-motion="scroll" or "tilt", so the CSS can switch the effect on for small screens.
 * Nothing happens with a mouse or trackpad (usePointerVars does that) or with reduced motion.
 */
export function useDeviceMotionVars<T extends HTMLElement>(ref: RefObject<T | null>) {
  const [ask, setAsk] = useState(false);
  const starter = useRef<() => void>(() => {});
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    let px = 0;
    let py = 0;
    let frame = 0;
    let visible = true;
    let tilting = false;
    const paint = () => {
      frame = 0;
      el.style.setProperty('--px', px.toFixed(3));
      el.style.setProperty('--py', py.toFixed(3));
    };
    const queue = () => { if (!frame && visible) frame = requestAnimationFrame(paint); };

    el.setAttribute('data-motion', 'scroll');
    const onScroll = () => {
      if (tilting) return;
      const box = el.getBoundingClientRect();
      // 0 with the element at the top of the screen, 1 when it has scrolled out of view.
      const gone = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height)));
      py = gone;
      px = Math.sin(gone * Math.PI) * 0.6;
      queue();
    };

    // Rest position: how the visitor holds the device. It follows slowly, so a new way of holding becomes the new rest.
    let rest: { beta: number; gamma: number } | null = null;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      if (!rest) rest = { beta: e.beta, gamma: e.gamma };
      if (!tilting) { tilting = true; el.setAttribute('data-motion', 'tilt'); }
      px = clamp((e.gamma - rest.gamma) / 18);
      py = clamp((e.beta - rest.beta) / 18);
      rest.beta += (e.beta - rest.beta) * 0.01;
      rest.gamma += (e.gamma - rest.gamma) * 0.01;
      queue();
    };
    const listen = () => window.addEventListener('deviceorientation', onTilt);

    const Orientation = (window as Window & { DeviceOrientationEvent?: TiltPermission }).DeviceOrientationEvent;
    let alive = true;
    if (Orientation && typeof Orientation.requestPermission === 'function') {
      starter.current = () => {
        Orientation.requestPermission!()
          .then((answer) => { if (answer === 'granted') listen(); })
          .catch(() => { /* no answer: the scroll effect stays */ })
          .finally(() => { if (alive) setAsk(false); });
      };
      // First try without a press. A browser that needs no question says yes right away;
      // iOS refuses a request that does not come from a press, and then the button is shown.
      Orientation.requestPermission()
        .then((answer) => { if (answer === 'granted') listen(); else if (alive) setAsk(true); })
        .catch(() => { if (alive) setAsk(true); });
    } else if (Orientation) {
      listen();
    }

    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    seen.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      alive = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('deviceorientation', onTilt);
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.removeAttribute('data-motion');
    };
  }, [ref]);
  const start = useCallback(() => starter.current(), []);
  return { ask, start };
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

/**
 * The eyes of the MyUI logo follow the pointer. Each pupil moves inside its own eye, toward the pointer.
 * Only on devices with a mouse or trackpad, and not with reduced motion. Without a pointer the eyes rest
 * in their normal position (the same as in Figma and the favicon).
 */
export function useLogoEyes() {
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    // Geometry of the mark, in viewBox units (32 x 32): see LogoMark in src/docs/brand/Logo.tsx.
    const EYE_Y = 13;
    const EYES = [9.5, 22.5];
    const REST = { x: -1.5, y: -1.5 }; // where the pupil sits in rest, from the eye center
    const MAX = 3; // eye radius 6.5 minus pupil radius 3, with a little room
    let frame = 0;
    let last: PointerEvent | null = null;

    const look = () => {
      frame = 0;
      if (!last) return;
      for (const mark of document.querySelectorAll<SVGSVGElement>('.myui-logo__mark')) {
        const box = mark.getBoundingClientRect();
        if (box.width === 0) continue;
        const unit = box.width / 32;
        mark.querySelectorAll<SVGCircleElement>('.myui-logo__pupil').forEach((pupil, i) => {
          const dx = (last!.clientX - (box.left + EYES[i] * unit)) / unit;
          const dy = (last!.clientY - (box.top + EYE_Y * unit)) / unit;
          const distance = Math.hypot(dx, dy) || 1;
          // Close by, the pupil is right under the pointer; far away, it rests against the edge of the eye.
          const reach = Math.min(MAX, distance);
          const x = (dx / distance) * reach - REST.x;
          const y = (dy / distance) * reach - REST.y;
          pupil.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
        });
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      last = e;
      if (!frame) frame = requestAnimationFrame(look);
    };
    const rest = () => {
      last = null;
      document.querySelectorAll<SVGCircleElement>('.myui-logo__pupil').forEach((pupil) => pupil.style.removeProperty('transform'));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', look, { passive: true });
    document.documentElement.addEventListener('pointerleave', rest);
    window.addEventListener('blur', rest);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', look);
      document.documentElement.removeEventListener('pointerleave', rest);
      window.removeEventListener('blur', rest);
      cancelAnimationFrame(frame);
      rest();
    };
  }, []);
}

const SPONSOR_KEY = 'myui-sponsor-asked';
/**
 * Shows the sponsor thank-you once per visitor, after the first copy of an install command or code
 * example on the site. It waits a moment, so the "Copied" message is read first.
 */
export function useSponsorToast(delay = 1200) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (store.get(SPONSOR_KEY)) return;
    let timer: number | undefined;
    const onClick = (e: Event) => {
      const button = (e.target as Element | null)?.closest('.rb-copy__row button, .rb-code-block__header button');
      if (!button || store.get(SPONSOR_KEY)) return;
      store.set(SPONSOR_KEY, '1');
      timer = window.setTimeout(() => setOpen(true), delay);
      document.removeEventListener('click', onClick, true);
    };
    document.addEventListener('click', onClick, true);
    return () => { document.removeEventListener('click', onClick, true); window.clearTimeout(timer); };
  }, [delay]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  return { open, close: () => setOpen(false) };
}
