import { useEffect, useRef, type HTMLAttributes } from 'react';
import { cx } from '../utils/cx';
import { getMotionPreference } from '../utils/motion';
import { BACKGROUNDS, type BackgroundPreset } from './presets';
import { readColors, start } from './runtime';
import './effects.css';

export interface ShaderBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  /** mesh: soft fields of color that drift slowly. grain: the same with fine grain. Default mesh. */
  preset?: BackgroundPreset;
  /** How strong the colors show, 0 to 1. Default 1. */
  intensity?: number;
  /** Speed of the movement. 0 stands still. Default 1. */
  speed?: number;
  /** Four CSS colors: the base and three accents. Default: the shader tokens, which follow brand and theme. */
  colors?: [string, string, string, string];
}

const DEFAULT_COLORS: ShaderBackgroundProps['colors'] = ['var(--shader-color-1)', 'var(--shader-color-2)', 'var(--shader-color-3)', 'var(--shader-color-4)'];

/**
 * A moving background behind your content, drawn by a shader. Decoration only: the canvas is hidden from assistive
 * technology and takes no clicks. Without WebGL2, with data-motion="none" or on an error, the still gradient stays.
 * With reduced motion the shader shows one still frame.
 */
export function ShaderBackground({ preset = 'mesh', intensity = 1, speed = 1, colors = DEFAULT_COLORS, className, children, ...rest }: ShaderBackgroundProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const key = colors!.join('|');
  useEffect(() => {
    const el = root.current, c = canvas.current;
    if (!el || !c) return;
    let shader = getMotionPreference(el) === 'none' ? null : start(c, BACKGROUNDS[preset]);
    c.hidden = !shader;
    if (!shader) return;
    const apply = () => {
      if (!shader) return;
      const motion = getMotionPreference(el);
      if (motion === 'none') { shader.destroy(); shader = null; c.hidden = true; return; }
      const [c0, c1, c2, c3] = readColors(el, colors!);
      shader.set({ u_c0: c0, u_c1: c1, u_c2: c2, u_c3: c3, u_intensity: intensity });
      shader.play(motion === 'full' && speed > 0);
    };
    apply();
    // Brand, theme and motion can change while the page is open.
    const mo = new MutationObserver(apply);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-brand', 'data-motion'], subtree: true });
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    media?.addEventListener?.('change', apply);
    return () => { mo.disconnect(); media?.removeEventListener?.('change', apply); shader?.destroy(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset, intensity, speed, key]);
  return (
    <div ref={root} className={cx('rb-shader-bg', className)} {...rest}>
      <canvas ref={canvas} className="rb-shader-bg__canvas" aria-hidden="true" hidden />
      {children}
    </div>
  );
}
