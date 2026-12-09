// Color helpers for the Brand builder: hex <-> OKLCH, a 12-step brand scale and WCAG contrast.
// No dependencies. OKLCH keeps steps perceptually even, so every brand color gets a similar-feeling scale.

export const STEPS = ['25', '50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'] as const;
export type Step = (typeof STEPS)[number];

/* Target lightness per step (OKLCH L). Taken from the Iris scale, so generated scales feel the same. */
const L: Record<Step, number> = { '25': 0.985, '50': 0.965, '100': 0.93, '200': 0.87, '300': 0.78, '400': 0.68, '500': 0.6, '600': 0.53, '700': 0.47, '800': 0.4, '900': 0.35, '950': 0.25 };
/* Chroma factor per step relative to the input color: light and very dark steps carry less color. */
const C: Record<Step, number> = { '25': 0.08, '50': 0.16, '100': 0.3, '200': 0.55, '300': 0.8, '400': 0.95, '500': 1, '600': 1, '700': 0.92, '800': 0.78, '900': 0.66, '950': 0.5 };

type RGB = [number, number, number];
const toLin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

export function hexToRgb(hex: string): RGB | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split('').map((c) => c + c).join('') : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as RGB;
}
export const rgbToHex = (rgb: RGB) => '#' + rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0')).join('');

function rgbToOklch([r, g, b]: RGB): [number, number, number] {
  const [lr, lg, lb] = [toLin(r), toLin(g), toLin(b)];
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L_ = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const b2 = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L_, Math.hypot(a, b2), (Math.atan2(b2, a) * 180) / Math.PI];
}
function oklchToRgb(Lv: number, Cv: number, H: number): RGB {
  const a = Cv * Math.cos((H * Math.PI) / 180);
  const b = Cv * Math.sin((H * Math.PI) / 180);
  const l = (Lv + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (Lv - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (Lv - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    toGam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    toGam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    toGam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}
const inGamut = (rgb: RGB) => rgb.every((c) => c >= -0.0005 && c <= 1.0005);
/* Reduce chroma until the color fits in sRGB (keeps hue and lightness). */
function fit(Lv: number, Cv: number, H: number): RGB {
  let c = Cv;
  let rgb = oklchToRgb(Lv, c, H);
  while (!inGamut(rgb) && c > 0.001) { c *= 0.95; rgb = oklchToRgb(Lv, c, H); }
  return rgb;
}

/**
 * 12-step scale from one brand color. The input color is placed on the step whose lightness is closest
 * (usually 500 to 700) and kept exactly; the other steps are generated around it.
 */
export function brandScale(hex: string): { scale: Record<Step, string>; anchor: Step } | null {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const [l0, c0, h0] = rgbToOklch(rgb);
  const anchor = STEPS.reduce((best, s) => (Math.abs(L[s] - l0) < Math.abs(L[best] - l0) ? s : best), '600' as Step);
  const shift = l0 - L[anchor];
  const scale = {} as Record<Step, string>;
  for (const s of STEPS) {
    // shift the curve a bit towards the input so neighbours stay close, fading out to the ends
    const w = 1 - Math.min(1, Math.abs(STEPS.indexOf(s) - STEPS.indexOf(anchor)) / 4);
    scale[s] = s === anchor ? rgbToHex(rgb) : rgbToHex(fit(Math.min(0.99, L[s] + shift * w), c0 * C[s], h0));
  }
  return { scale, anchor };
}

const lum = (rgb: RGB) => { const [r, g, b] = rgb.map(toLin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export function contrast(a: string, b: string): number {
  const A = hexToRgb(a), B = hexToRgb(b);
  if (!A || !B) return 0;
  const [x, y] = [lum(A), lum(B)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/**
 * Accent button in the exact accent color: hover and pressed are the next two darker steps, and the text is
 * white or gray 900, whichever has the most contrast on all three. Copy in skills/myui-brand/scripts/build-brand.mjs.
 */
export const WHITE = '#ffffff';
export const GRAY_900 = '#141a24';
export type AccentButton = { surface: string; hover: string; pressed: string; foreground: string };
export function accentButtonColors(hex: string, override: Partial<AccentButton> = {}): AccentButton | null {
  const r = brandScale(hex);
  if (!r) return null;
  const i = STEPS.indexOf(r.anchor);
  const step = (n: number) => r.scale[STEPS[Math.min(STEPS.length - 1, i + n)]];
  const surface = (override.surface || r.scale[r.anchor]).toLowerCase(), hover = (override.hover || step(1)).toLowerCase(), pressed = (override.pressed || step(2)).toLowerCase();
  const min = (fg: string) => Math.min(...[surface, hover, pressed].map((bg) => contrast(fg, bg)));
  const foreground = (override.foreground || (min(WHITE) >= min(GRAY_900) ? WHITE : GRAY_900)).toLowerCase();
  return { surface, hover, pressed, foreground };
}

/**
 * Primary button in its own color, for example black next to a colored brand. Sets --brand-color-primary-solid-*.
 * Hover and pressed go lighter on a dark color and darker on a light one. Dark gets its own set: a color that does
 * not stand out on the dark background becomes a white button with dark text. Copy in skills/myui-brand/scripts/build-brand.mjs.
 */
export const DARK_SURFACE = '#0b0f17';
export type SolidSet = { surface: string; hover: string; pressed: string; foreground: string };
export type PrimaryButton = SolidSet & { dark: SolidSet };
export type PrimaryButtonInput = Partial<SolidSet> & { dark?: Partial<SolidSet> };
const shade = (hex: string, d: number) => { const [l, c, h] = rgbToOklch(hexToRgb(hex)!); return rgbToHex(fit(Math.max(0, Math.min(1, l + d)), c, h)); };
function solidSet(surfaceIn: string, o: Partial<SolidSet> = {}): SolidSet {
  const surface = surfaceIn.toLowerCase();
  const dir = rgbToOklch(hexToRgb(surface)!)[0] < 0.4 ? 1 : -1;
  const hover = (o.hover || shade(surface, dir * 0.07)).toLowerCase(), pressed = (o.pressed || shade(surface, dir * 0.13)).toLowerCase();
  const min = (fg: string) => Math.min(...[surface, hover, pressed].map((bg) => contrast(fg, bg)));
  const foreground = (o.foreground || (min(WHITE) >= min(GRAY_900) ? WHITE : GRAY_900)).toLowerCase();
  return { surface, hover, pressed, foreground };
}
export function primaryButtonColors(primaryHex: string, o: PrimaryButtonInput = {}): PrimaryButton | null {
  if (!hexToRgb(o.surface || primaryHex)) return null;
  const light = solidSet(o.surface || primaryHex, o);
  const d = o.dark || {};
  const dark = d.surface || contrast(light.surface, DARK_SURFACE) >= 3 ? solidSet(d.surface || light.surface, d.surface ? d : { ...light, ...d }) : solidSet(WHITE, { hover: '#e3e7ed', pressed: '#cbd2dc', foreground: contrast(light.surface, WHITE) >= 7 ? light.surface : GRAY_900, ...d });
  return { ...light, dark };
}

/**
 * Corner sizes on the MyUI radius steps. MyUI builds on a 4 px grid; the half steps 2, 6 and 10 px exist as primitives.
 * Every other size goes to the nearest step, the smaller one on a tie. Copy in skills/myui-brand/scripts/build-brand.mjs.
 */
const RADIUS_STEPS: [number, string][] = [[0, '0'], [2, '0,5'], [4, '1'], [6, '1,5'], [8, '2'], [10, '2,5'], [12, '3'], [16, '4'], [20, '5'], [24, '6'], [28, '7'], [32, '8'], [36, '9'], [40, '10']];
const snapRadius = (px: number) => RADIUS_STEPS.reduce((best, s) => (Math.abs(s[0] - px) < Math.abs(best[0] - px) ? s : best));
const RADIUS_BASE = { control: { xxs: 2, xs: 4, sm: 6, md: 8, lg: 10 }, containers: { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16 }, overlays: { xs: 4, sm: 8, md: 12, lg: 16 } } as const;
export type RadiusGroup = { input: number | 'full'; px: number | 'full'; steps: Record<string, string> };
export type RadiusInput = { control?: number | 'full'; container?: number };
function radiusGroup(group: keyof typeof RADIUS_BASE, input: number | 'full'): RadiusGroup {
  if (input === 'full') return { input, px: 'full', steps: { sm: 'full', md: 'full', lg: 'full' } };
  const [px] = snapRadius(input);
  const base = RADIUS_BASE[group] as Record<string, number>;
  return { input, px, steps: Object.fromEntries(Object.keys(base).map((k) => [k, snapRadius((base[k] * px) / base.md)[1]])) };
}
export function radiusFor(input: RadiusInput): Record<string, RadiusGroup> | null {
  const out: Record<string, RadiusGroup> = {};
  if (input.control !== undefined) out.control = radiusGroup('control', input.control);
  if (input.container !== undefined) { out.containers = radiusGroup('containers', input.container); out.overlays = radiusGroup('overlays', input.container); }
  return Object.keys(out).length ? out : null;
}
/** [group, size, radius step] for every corner token, for example ['control', 'md', '2,5']. */
export const radiusEntries = (radius: Record<string, RadiusGroup> | null) => Object.entries(radius || {}).flatMap(([group, g]) => Object.entries(g.steps).map(([size, step]) => [group, size, step] as [string, string, string]));

/**
 * Grays with the hue of your color: same lightness and amount of color as the MyUI grays, so contrast stays the same.
 * A color with (almost) no hue gives pure grays. Copy in skills/myui-brand/scripts/build-brand.mjs.
 */
const GRAYS: Record<Step, string> = { '25': '#fcfcfd', '50': '#f8f9fb', '100': '#f1f3f6', '200': '#e3e7ed', '300': '#cbd2dc', '400': '#838d9a', '500': '#6b7585', '600': '#4d5666', '700': '#384150', '800': '#222935', '900': '#141a24', '950': '#0b0f17' };
export function neutralScale(hex: string): Record<Step, string> | null {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const [, c, h] = rgbToOklch(rgb);
  return Object.fromEntries(STEPS.map((s) => { const [l, gc] = rgbToOklch(hexToRgb(GRAYS[s])!); return [s, rgbToHex(fit(l, c < 0.004 ? 0 : gc, h))]; })) as Record<Step, string>;
}
export const STATUS = ['success', 'warning', 'error', 'info'] as const;
/** The step each status color uses for text in Light. */
export const STATUS_TEXT: Record<(typeof STATUS)[number], Step> = { success: '700', warning: '700', error: '600', info: '600' };
