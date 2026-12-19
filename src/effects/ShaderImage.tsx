import { useEffect, useRef, type ImgHTMLAttributes } from 'react';
import { cx } from '../utils/cx';
import { getMotionPreference } from '../utils/motion';
import { IMAGE_EFFECTS, type ImagePreset } from './presets';
import { start } from './runtime';
import './effects.css';

export interface ShaderImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  /** Describe the image, or pass "" when it is decoration. */
  alt: string;
  /** ripple: a soft wave from the pointer. Default ripple. */
  preset?: ImagePreset;
  /** How strong the effect is, 0 to 1. Default 1. */
  intensity?: number;
}

/**
 * An image with a shader effect on hover. The real <img> is always in the page, so alt text, loading and
 * right-click keep working. The effect only runs with full motion and WebGL2. An image from another site needs CORS;
 * without it you see the plain image.
 */
export function ShaderImage({ preset = 'ripple', intensity = 1, className, style, ...img }: ShaderImageProps) {
  const root = useRef<HTMLSpanElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = root.current, pic = image.current, c = canvas.current;
    if (!el || !pic || !c) return;
    let shader: ReturnType<typeof start> = null;
    let amount = 0, target = 0, raf = 0;
    const stop = () => { shader?.destroy(); shader = null; c.hidden = true; };
    const fit = (): [number, number] => {
      const box = el.clientWidth / Math.max(1, el.clientHeight), nat = pic.naturalWidth / Math.max(1, pic.naturalHeight);
      return box > nat ? [1, nat / box] : [box / nat, 1];
    };
    const ease = () => {
      raf = 0;
      amount += (target - amount) * 0.12;
      if (Math.abs(target - amount) < 0.005) amount = target;
      shader?.set({ u_amount: amount });
      if (amount === 0 && target === 0) { shader?.play(false); c.hidden = true; return; }
      raf = requestAnimationFrame(ease);
    };
    const enter = () => {
      if (getMotionPreference(el) !== 'full' || !pic.complete || !pic.naturalWidth) return;
      shader ??= start(c, IMAGE_EFFECTS[preset]);
      if (!shader) return;
      c.hidden = false;
      if (!shader.image(pic)) { stop(); return; }
      shader.set({ u_intensity: intensity, u_fit: fit(), u_pointer: [0.5, 0.5] });
      shader.play(true);
      target = 1;
      if (!raf) raf = requestAnimationFrame(ease);
    };
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); shader?.set({ u_pointer: [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height] }); };
    const leave = () => { target = 0; if (!raf && shader) raf = requestAnimationFrame(ease); };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointerenter', enter); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); if (raf) cancelAnimationFrame(raf); stop(); };
  }, [preset, intensity, img.src]);
  return (
    <span ref={root} className={cx('rb-shader-image', className)} style={style}>
      <img ref={image} crossOrigin="anonymous" {...img} />
      <canvas ref={canvas} className="rb-shader-image__canvas" aria-hidden="true" hidden />
    </span>
  );
}
