import { useEffect, useState, type RefObject } from 'react';

/** How much may move: everything, no movement (fades and colors stay), or nothing. */
export type MotionPreference = 'full' | 'reduced' | 'none';

const QUERY = '(prefers-reduced-motion: reduce)';
const systemReduces = () => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(QUERY).matches;

/**
 * The motion setting for an element: the system setting of the user first, then the closest `data-motion`.
 * A page can lower motion with `data-motion`, but never turn it back on for a user who asked for less.
 */
export function getMotionPreference(el?: Element | null): MotionPreference {
  if (typeof document === 'undefined') return 'full';
  const set = (el ?? document.documentElement).closest('[data-motion]')?.getAttribute('data-motion');
  if (set === 'none') return 'none';
  if (systemReduces() || set === 'reduced') return 'reduced';
  return 'full';
}

/**
 * True when movement (sliding, scaling, smooth scrolling) should be skipped. Follows the system setting and `data-motion`.
 * Pass a ref to follow a `data-motion` on a part of the page; without it the hook reads the root element.
 */
export function useReducedMotion(ref?: RefObject<Element | null>): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const read = () => setReduced(getMotionPreference(ref?.current) !== 'full');
    read();
    const media = typeof window.matchMedia === 'function' ? window.matchMedia(QUERY) : null;
    media?.addEventListener?.('change', read);
    const observer = typeof MutationObserver === 'function' ? new MutationObserver(read) : null;
    observer?.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'], subtree: true });
    return () => { media?.removeEventListener?.('change', read); observer?.disconnect(); };
  }, [ref]);
  return reduced;
}
