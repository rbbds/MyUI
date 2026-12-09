#!/usr/bin/env node
// MyUI brand builder for the command line. No dependencies, Node 18 or newer.
//
//   node build-brand.mjs <brand-input.json> [output folder]
//
// Reads the brand input (see ../brand.schema.json) and writes to the output folder (default: ./brand-output):
//   brand.json             everything resolved: input, 12-step scales, font stacks, contrast checks
//   brand-<slug>.css       CSS to load after @rbbds/ui/styles.css
//   figma-brand.json       values for the ↳ brand collection in Figma (also read by the Brand import plugin)
// With colors.accentButton the accent button uses your exact accent color (--brand-color-accent-solid-*).
// Without it nothing changes: accent 400 with dark text.
// colors.neutral tints the grays, colors.success, warning, error and info replace a status color (--brand-color-<name>-*).
// colors.heading gives titles their own color in Light (--brand-color-heading). In Dark titles keep the light text color.
// Leave them out to keep the MyUI defaults.
// It prints a short report. The exit code is 1 when the input is not valid, 0 otherwise (contrast warnings do not fail).
//
// The color math is the same as the Brand builder in Storybook (src/docs/brand/color.ts). Keep them in sync.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

/* ---------- color math (copy of src/docs/brand/color.ts) ---------- */
const STEPS = ['25', '50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
const L = { 25: 0.985, 50: 0.965, 100: 0.93, 200: 0.87, 300: 0.78, 400: 0.68, 500: 0.6, 600: 0.53, 700: 0.47, 800: 0.4, 900: 0.35, 950: 0.25 };
const C = { 25: 0.08, 50: 0.16, 100: 0.3, 200: 0.55, 300: 0.8, 400: 0.95, 500: 1, 600: 1, 700: 0.92, 800: 0.78, 900: 0.66, 950: 0.5 };
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex).trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split('').map((c) => c + c).join('') : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}
const rgbToHex = (rgb) => '#' + rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0')).join('');
function rgbToOklch([r, g, b]) {
  const [lr, lg, lb] = [toLin(r), toLin(g), toLin(b)];
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L_ = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const b2 = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L_, Math.hypot(a, b2), (Math.atan2(b2, a) * 180) / Math.PI];
}
function oklchToRgb(Lv, Cv, H) {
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
const inGamut = (rgb) => rgb.every((c) => c >= -0.0005 && c <= 1.0005);
function fit(Lv, Cv, H) {
  let c = Cv;
  let rgb = oklchToRgb(Lv, c, H);
  while (!inGamut(rgb) && c > 0.001) { c *= 0.95; rgb = oklchToRgb(Lv, c, H); }
  return rgb;
}
function brandScale(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const [l0, c0, h0] = rgbToOklch(rgb);
  const anchor = STEPS.reduce((best, s) => (Math.abs(L[s] - l0) < Math.abs(L[best] - l0) ? s : best), '600');
  const shift = l0 - L[anchor];
  const scale = {};
  for (const s of STEPS) {
    const w = 1 - Math.min(1, Math.abs(STEPS.indexOf(s) - STEPS.indexOf(anchor)) / 4);
    scale[s] = s === anchor ? rgbToHex(rgb) : rgbToHex(fit(Math.min(0.99, L[s] + shift * w), c0 * C[s], h0));
  }
  return { scale, anchor };
}
const lum = (rgb) => { const [r, g, b] = rgb.map(toLin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
function contrast(a, b) {
  const A = hexToRgb(a), B = hexToRgb(b);
  if (!A || !B) return 0;
  const [x, y] = [lum(A), lum(B)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
/* Accent button in your exact accent color: hover and pressed are the next two darker steps,
   and the text is white or gray 900, whichever has the most contrast on all three. Copy of accentButtonColors() in color.ts. */
const WHITE = '#ffffff', GRAY_900 = '#141a24';
function accentButtonColors(hex, override = {}) {
  const r = brandScale(hex);
  if (!r) return null;
  const i = STEPS.indexOf(r.anchor);
  const step = (n) => r.scale[STEPS[Math.min(STEPS.length - 1, i + n)]];
  const surface = (override.surface || r.scale[r.anchor]).toLowerCase(), hover = (override.hover || step(1)).toLowerCase(), pressed = (override.pressed || step(2)).toLowerCase();
  const min = (fg) => Math.min(...[surface, hover, pressed].map((bg) => contrast(fg, bg)));
  const foreground = (override.foreground || (min(WHITE) >= min(GRAY_900) ? WHITE : GRAY_900)).toLowerCase();
  return { surface, hover, pressed, foreground };
}
/* Grays with the hue of your color: same lightness and amount of color as the MyUI grays, so contrast stays the same.
   A color with (almost) no hue gives pure grays. Copy of neutralScale() in color.ts. */
const GRAYS = { 25: '#fcfcfd', 50: '#f8f9fb', 100: '#f1f3f6', 200: '#e3e7ed', 300: '#cbd2dc', 400: '#838d9a', 500: '#6b7585', 600: '#4d5666', 700: '#384150', 800: '#222935', 900: '#141a24', 950: '#0b0f17' };
function neutralScale(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const [, c, h] = rgbToOklch(rgb);
  return Object.fromEntries(STEPS.map((s) => { const [l, gc] = rgbToOklch(hexToRgb(GRAYS[s])); return [s, rgbToHex(fit(l, c < 0.004 ? 0 : gc, h))]; }));
}
const STATUS = ['success', 'warning', 'error', 'info'];
/* The step each status color uses for text in Light (see ↳ theme). */
const STATUS_TEXT = { success: '700', warning: '700', error: '600', info: '600' };

/* Primary button in its own color, for example black next to a colored brand. Sets --brand-color-primary-solid-*,
   which every full brand surface uses: primary button, checked checkbox and radio, toggle, progress, slider.
   Hover and pressed go lighter on a dark color and darker on a light one. Dark gets its own set: when the color
   does not stand out on the dark background, the button turns light with dark text. */
const shade = (hex, d) => { const [l, c, h] = rgbToOklch(hexToRgb(hex)); return rgbToHex(fit(Math.max(0, Math.min(1, l + d)), c, h)); };
function solidSet(surfaceIn, o = {}) {
  const surface = surfaceIn.toLowerCase();
  const dir = rgbToOklch(hexToRgb(surface))[0] < 0.4 ? 1 : -1;
  const hover = (o.hover || shade(surface, dir * 0.07)).toLowerCase(), pressed = (o.pressed || shade(surface, dir * 0.13)).toLowerCase();
  const min = (fg) => Math.min(...[surface, hover, pressed].map((bg) => contrast(fg, bg)));
  const foreground = (o.foreground || (min(WHITE) >= min(GRAY_900) ? WHITE : GRAY_900)).toLowerCase();
  return { surface, hover, pressed, foreground };
}
function primaryButtonColors(primaryHex, o = {}) {
  const light = solidSet(o.surface || primaryHex, o);
  const d = o.dark || {};
  const dark = d.surface || contrast(light.surface, DARK_SURFACE) >= 3 ? solidSet(d.surface || light.surface, d.surface ? d : { ...light, ...d }) : solidSet(WHITE, { hover: '#e3e7ed', pressed: '#cbd2dc', foreground: contrast(light.surface, WHITE) >= 7 ? light.surface : GRAY_900, ...d });
  return { ...light, dark };
}

/* ---------- corners ---------- */
/* Corner sizes from a brand guide, on the MyUI radius steps. MyUI builds on a 4 px grid; the half steps 2, 6 and 10 px
   exist as primitives, so they may be used. Every other size goes to the nearest step, the smaller one on a tie. */
const RADIUS_STEPS = [[0, '0'], [2, '0,5'], [4, '1'], [6, '1,5'], [8, '2'], [10, '2,5'], [12, '3'], [16, '4'], [20, '5'], [24, '6'], [28, '7'], [32, '8'], [36, '9'], [40, '10']];
const snapRadius = (px) => RADIUS_STEPS.reduce((best, s) => (Math.abs(s[0] - px) < Math.abs(best[0] - px) ? s : best));
/* The Iris sizes. You give the md size; the other sizes keep the same proportion to it. */
const RADIUS_BASE = { control: { xxs: 2, xs: 4, sm: 6, md: 8, lg: 10 }, containers: { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16 }, overlays: { xs: 4, sm: 8, md: 12, lg: 16 } };
function radiusGroup(group, input) {
  if (input === 'full') return { input, px: 'full', steps: { sm: 'full', md: 'full', lg: 'full' } };
  const [px] = snapRadius(input);
  const base = RADIUS_BASE[group];
  return { input, px, steps: Object.fromEntries(Object.keys(base).map((k) => [k, snapRadius((base[k] * px) / base.md)[1]])) };
}
function radiusFor(input) {
  if (!input) return null;
  const out = {};
  if (input.control !== undefined) out.control = radiusGroup('control', input.control);
  if (input.container !== undefined) { out.containers = radiusGroup('containers', input.container); out.overlays = radiusGroup('overlays', input.container); }
  return Object.keys(out).length ? out : null;
}
const radiusEntries = (radius) => Object.entries(radius || {}).flatMap(([group, g]) => Object.entries(g.steps).map(([size, step]) => [group, size, step]));

/* ---------- shape of a style ---------- */
/* What makes Iris, Forest and Berry differ in shape: corners, one border width and two title weights.
   [group, size, primitive collection in Figma, prefix of the primitive, Iris, Forest, Berry]. Copy of the ↳ brand modes in Figma
   and of tokens.css; `npm run check:brand` fails when they drift apart. Used for the Figma values (so a brand does not depend on
   the example modes still being in the file) and for brands.css (several brands side by side). */
const SHAPE = [
  ...[['control', 'xxs', '0,5', '0', '0,5'], ['control', 'xs', '1', '0', '1'], ['control', 'sm', '1,5', '0', 'full'], ['control', 'md', '2', '0', 'full'], ['control', 'lg', '2,5', '0', 'full'],
    ['containers', 'xxs', '0,5', '0', '0,5'], ['containers', 'xs', '1', '0', '1'], ['containers', 'sm', '2', '0', '4'], ['containers', 'md', '3', '0', '5'], ['containers', 'lg', '4', '0', '6'],
    ['overlays', 'xs', '1', '0', '1'], ['overlays', 'sm', '2', '0', '4'], ['overlays', 'md', '3', '0', '5'], ['overlays', 'lg', '4', '0', '6']].map(([g, s, ...v]) => [`radius/${g}/${s}`, '∙ border', 'radius', ...v]),
  ['border-width/control/default', '∙ border', 'width', '1', '1', '2'],
  ['font-weight/titles/semibold', '∙ typography', 'font-weight', '600', '600', '800'],
  ['font-weight/titles/bold', '∙ typography', 'font-weight', '700', '700', '800'],
];
const STYLE_INDEX = { iris: 3, forest: 4, berry: 5 };
/* { 'radius/control/md': { collection, alias: 'radius/2', css: 'var(--radius-2)' }, … } for a style, with your own corners on top. */
function shapeFor(style, radius) {
  const out = Object.fromEntries(SHAPE.map((row) => [row[0], { collection: row[1], alias: `${row[2]}/${row[STYLE_INDEX[style]]}` }]));
  for (const [g, size, step] of radiusEntries(radius)) out[`radius/${g}/${size}`] = { collection: '∙ border', alias: `radius/${step}` };
  for (const v of Object.values(out)) v.css = `var(--${v.alias.replace(/[\/,]/g, '-')})`;
  return out;
}
/* The default links of the button and heading variables in ↳ brand (the same in Iris, Forest and Berry). */
const FIGMA_DEFAULTS = {
  ...Object.fromEntries(['', '-dark'].flatMap((d) => [[`primary-solid${d}/surface`, 'brand/color/primary/600'], [`primary-solid${d}/surface-hover`, 'brand/color/primary/700'], [`primary-solid${d}/surface-pressed`, 'brand/color/primary/800'], [`primary-solid${d}/foreground`, 'base/white']])),
  'accent-solid/surface': 'brand/color/accent/400', 'accent-solid/surface-hover': 'brand/color/accent/500', 'accent-solid/surface-pressed': 'brand/color/accent/600', 'accent-solid/foreground': 'brand/color/neutral/900',
  heading: 'brand/color/neutral/900',
};
export const STYLE_SHAPE = Object.fromEntries(Object.keys(STYLE_INDEX).map((s) => [s, shapeFor(s, null)]));

/* ---------- brand ---------- */
const DARK_SURFACE = '#0b0f17';
const STYLES = { iris: 'Iris', forest: 'Forest', berry: 'Berry' };
const KNOWN_SERIF = ['Source Serif 4', 'Merriweather', 'Lora', 'Playfair Display', 'Fraunces', 'DM Serif Display', 'Libre Baskerville', 'EB Garamond', 'Crimson Pro', 'Noto Serif', 'PT Serif', 'Roboto Serif'];
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-brand';
const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);

function validate(input) {
  const errors = [];
  if (!input || typeof input !== 'object') return ['The input is not a JSON object.'];
  if (!input.name || typeof input.name !== 'string') errors.push('name is missing.');
  if (!STYLES[input.style]) errors.push('style must be "iris", "forest" or "berry".');
  if (!input.colors || !isHex(input.colors.primary)) errors.push('colors.primary must be a hex color like #0e5e6f.');
  if (input.colors?.accent !== undefined && !isHex(input.colors.accent)) errors.push('colors.accent must be a hex color like #e07a2f, or left out.');
  for (const k of ['heading', 'neutral', ...STATUS]) if (input.colors?.[k] !== undefined && !isHex(input.colors[k])) errors.push(`colors.${k} must be a hex color like #6b7585, or left out.`);
  if (input.colors?.accentButton !== undefined) {
    const ab = input.colors.accentButton;
    if (!ab || typeof ab !== 'object' || Array.isArray(ab)) errors.push('colors.accentButton must be an object, for example {} or { "foreground": "#ffffff" }.');
    else {
      if (!isHex(input.colors.accent)) errors.push('colors.accentButton needs colors.accent.');
      for (const k of Object.keys(ab)) { if (!['surface', 'hover', 'pressed', 'foreground'].includes(k)) errors.push(`colors.accentButton.${k} is not a known field.`); else if (!isHex(ab[k])) errors.push(`colors.accentButton.${k} must be a hex color like #388055.`); }
    }
  }
  if (input.colors?.primaryButton !== undefined) {
    const pb = input.colors.primaryButton;
    const KEYS = ['surface', 'hover', 'pressed', 'foreground'];
    if (!pb || typeof pb !== 'object' || Array.isArray(pb)) errors.push('colors.primaryButton must be an object, for example {} or { "surface": "#111111" }.');
    else for (const k of Object.keys(pb)) {
      if (k === 'dark') { const d = pb.dark; if (!d || typeof d !== 'object' || Array.isArray(d)) errors.push('colors.primaryButton.dark must be an object.'); else for (const dk of Object.keys(d)) { if (!KEYS.includes(dk)) errors.push(`colors.primaryButton.dark.${dk} is not a known field.`); else if (!isHex(d[dk])) errors.push(`colors.primaryButton.dark.${dk} must be a hex color like #ffffff.`); } }
      else if (!KEYS.includes(k)) errors.push(`colors.primaryButton.${k} is not a known field.`);
      else if (!isHex(pb[k])) errors.push(`colors.primaryButton.${k} must be a hex color like #111111.`);
    }
  }
  if (input.radius !== undefined) {
    const r = input.radius;
    const px = (v) => typeof v === 'number' && v >= 0 && v <= 40;
    if (!r || typeof r !== 'object' || Array.isArray(r)) errors.push('radius must be an object, for example { "control": 10, "container": 16 }.');
    else {
      for (const k of Object.keys(r)) if (!['control', 'container'].includes(k)) errors.push(`radius.${k} is not a known field.`);
      if (r.control !== undefined && r.control !== 'full' && !px(r.control)) errors.push('radius.control must be a number of pixels from 0 to 40, or "full" for pill shapes.');
      if (r.container !== undefined && !px(r.container)) errors.push('radius.container must be a number of pixels from 0 to 40.');
    }
  }
  if (!input.fonts || typeof input.fonts.body !== 'string' || typeof input.fonts.title !== 'string') errors.push('fonts.body and fonts.title are required.');
  return errors;
}

function checksFor(primary, accent, button, neutral, status = {}, heading) {
  const list = [
    { id: 'button-text', label: 'White text on a primary button (primary 600)', ratio: contrast('#ffffff', primary['600']) },
    { id: 'link-light', label: 'Link on white (primary 600)', ratio: contrast(primary['600'], '#ffffff') },
    { id: 'link-dark', label: 'Link in Dark (primary 400 on dark)', ratio: contrast(primary['400'], DARK_SURFACE) },
  ];
  if (accent && button) list.push(...['surface', 'hover', 'pressed'].map((k) => ({ id: `accent-button-${k}`, label: `Text on an accent button${k === 'surface' ? '' : `, ${k}`} (${button.foreground} on ${button[k]})`, ratio: contrast(button.foreground, button[k]) })));
  else if (accent) list.push({ id: 'accent-button', label: 'Dark text on an accent button (gray 900 on accent 400)', ratio: contrast('#101828', accent['400']) });
  if (accent) list.push({ id: 'accent-text', label: 'Accent text on white (accent 700)', ratio: contrast(accent['700'], '#ffffff') });
  if (heading) list.push({ id: 'heading-text', label: 'Heading on white', ratio: contrast(heading, '#ffffff') }, { id: 'heading-text-subtle', label: 'Heading on a light gray background (gray 50)', ratio: contrast(heading, (neutral || GRAYS)['50']) });
  if (neutral) list.push(
    { id: 'neutral-text', label: 'Text on white (neutral 900)', ratio: contrast(neutral['900'], '#ffffff') },
    { id: 'neutral-text-light', label: 'Light text on white (neutral 500)', ratio: contrast(neutral['500'], '#ffffff') },
    { id: 'neutral-text-dark', label: 'Text on the dark background (neutral 50 on neutral 950)', ratio: contrast(neutral['50'], neutral['950']) },
    { id: 'neutral-border', label: 'Field border on white (neutral 400)', ratio: contrast(neutral['400'], '#ffffff'), min: 3 },
  );
  for (const k of STATUS) if (status[k]) list.push({ id: `${k}-text`, label: `${k[0].toUpperCase()}${k.slice(1)} text on white (${k} ${STATUS_TEXT[k]})`, ratio: contrast(status[k][STATUS_TEXT[k]], '#ffffff') });
  if (status.error) list.push({ id: 'error-button', label: 'White text on a destructive button (error 600)', ratio: contrast('#ffffff', status.error['600']) });
  return list.map((c) => ({ ...c, ratio: Math.round(c.ratio * 100) / 100, pass: c.ratio >= (c.min || 4.5) }));
}

/* Nearest darker or lighter version of the primary color that passes the light-mode checks. */
function suggestPrimary(hex) {
  const [l0, c0, h0] = rgbToOklch(hexToRgb(hex));
  for (let i = 1; i <= 40; i++) {
    for (const dir of [-1, 1]) {
      const cand = rgbToHex(fit(l0 + dir * i * 0.01, c0, h0));
      const s = brandScale(cand).scale;
      if (contrast('#ffffff', s['600']) >= 4.5 && contrast(s['400'], DARK_SURFACE) >= 4.5) return cand;
    }
  }
  return null;
}

export function buildBrand(input) {
  const errors = validate(input);
  if (errors.length) return { errors };
  const serif = new Set([...(input.fonts.serif || []), ...KNOWN_SERIF]);
  const stack = (f) => (serif.has(f) ? `"${f}", ui-serif, Georgia, serif` : `"${f}", ui-sans-serif, system-ui, sans-serif`);
  const primary = brandScale(input.colors.primary);
  const accent = input.colors.accent ? brandScale(input.colors.accent) : null;
  const button = accent && input.colors.accentButton ? accentButtonColors(input.colors.accent, input.colors.accentButton) : null;
  const neutral = input.colors.neutral ? neutralScale(input.colors.neutral) : null;
  const status = Object.fromEntries(STATUS.filter((k) => input.colors[k]).map((k) => [k, brandScale(input.colors[k]).scale]));
  const heading = input.colors.heading ? input.colors.heading.toLowerCase() : null;
  const pButton = input.colors.primaryButton ? primaryButtonColors(input.colors.primary, input.colors.primaryButton) : null;
  let checks = checksFor(primary.scale, accent?.scale, button, neutral, status, heading);
  if (pButton) {
    const set = (id, where, s, page) => [
      ...['surface', 'hover', 'pressed'].map((k) => ({ id: `primary-button-${id}-${k}`, label: `Text on a primary button${where}${k === 'surface' ? '' : `, ${k}`} (${s.foreground} on ${s[k]})`, ratio: contrast(s.foreground, s[k]) })),
      { id: `primary-button-${id}-edge`, label: `Primary button against the page${where} (${s.surface})`, ratio: contrast(s.surface, page), min: 3 },
    ];
    const own = [...set('light', '', pButton, WHITE), ...set('dark', ' in Dark', pButton.dark, DARK_SURFACE)].map((c) => ({ ...c, ratio: Math.round(c.ratio * 100) / 100, pass: c.ratio >= (c.min || 4.5) }));
    checks = [...own, ...checks.filter((c) => c.id !== 'button-text')];
  }
  const warnings = [];
  const failing = checks.filter((c) => !c.pass);
  const other = /^(accent|heading|neutral|success|warning|error|info|primary-button)-/;
  const primaryFails = failing.filter((c) => !other.test(c.id));
  if (primaryFails.length) {
    const s = suggestPrimary(input.colors.primary);
    warnings.push(`Contrast too low: ${primaryFails.map((f) => `${f.label} ${f.ratio}:1`).join(', ')}. Need 4.5:1.${s ? ` A close color that passes: ${s}.` : ''}`);
  }
  const pButtonFails = failing.filter((c) => c.id.startsWith('primary-button-'));
  if (pButtonFails.length) warnings.push(`The primary button is too low in contrast: ${pButtonFails.map((f) => `${f.label} ${f.ratio}:1 (need ${f.min || 4.5}:1)`).join(', ')}. Change colors.primaryButton (foreground, or dark.surface for Dark).`);
  const accentButton = failing.find((c) => c.id === 'accent-button');
  if (accentButton) warnings.push(`Dark text on the accent button is ${accentButton.ratio}:1. Pick a lighter, brighter accent, or leave it out to keep the default yellow (#facc15).`);
  const buttonFails = failing.filter((c) => c.id.startsWith('accent-button-'));
  if (buttonFails.length) warnings.push(`Text on the accent button is too low in contrast: ${buttonFails.map((f) => `${f.label} ${f.ratio}:1`).join(', ')}. Need 4.5:1. Change colors.accentButton.foreground or pick a darker or lighter accent.`);
  const accentText = failing.find((c) => c.id === 'accent-text');
  if (accentText) warnings.push(`Accent text on white is ${accentText.ratio}:1. Use the accent for shapes and backgrounds, not for small text.`);
  const otherFails = failing.filter((c) => /^(heading|neutral|success|warning|error|info)-/.test(c.id));
  if (otherFails.length) warnings.push(`Contrast too low: ${otherFails.map((f) => `${f.label} ${f.ratio}:1 (need ${f.min || 4.5}:1)`).join(', ')}. Pick a darker color for that field, or leave it out to keep the MyUI default.`);
  const extra = [...(neutral ? [['neutral', neutral]] : []), ...STATUS.filter((k) => status[k]).map((k) => [k, status[k]])];
  const radius = radiusFor(input.radius);
  const shape = shapeFor(input.style, radius);
  for (const [group, g] of Object.entries(radius || {})) if (group !== 'overlays' && g.px !== 'full' && g.px !== g.input) warnings.push(`Corners of ${group === 'control' ? 'buttons and fields' : 'cards and panels'}: ${g.input} px is not a MyUI radius step. Used ${g.px} px, the nearest step on the 4 px grid.`);
  const brandSlug = slug(input.name);
  const name = STYLES[input.style];
  const selector = input.style === 'iris' ? ':root' : `:root[data-brand="${input.style}"]`;
  const fontPkgs = [...new Set([input.fonts.body, input.fonts.title])].filter((f) => f !== 'Inter').map((f) => `@fontsource/${slug(f)}`);
  const css = `/* ${input.name}: brand based on the style ${name}. Generated by the MyUI brand skill.
   1. Load this file after @rbbds/ui/styles.css.
${input.style === 'iris' ? '   2. You do not need data-brand: Iris is the default.' : `   2. Put data-brand="${input.style}" on <html>.`}
${fontPkgs.length ? `   3. Host the fonts yourself, for example: npm i ${fontPkgs.join(' ')} (check the font license first).` : '   3. Inter: npm i @fontsource-variable/inter'} */
${selector} {
${STEPS.map((s) => `  --brand-color-primary-${s}: ${primary.scale[s]};`).join('\n')}
${pButton ? [['', pButton], ['-dark', pButton.dark]].map(([d, s]) => `  --brand-color-primary-solid${d}-surface: ${s.surface};\n  --brand-color-primary-solid${d}-surface-hover: ${s.hover};\n  --brand-color-primary-solid${d}-surface-pressed: ${s.pressed};\n  --brand-color-primary-solid${d}-foreground: ${s.foreground};\n`).join('') : ''}${accent ? STEPS.map((s) => `  --brand-color-accent-${s}: ${accent.scale[s]};`).join('\n') + '\n' : ''}${button ? `  --brand-color-accent-solid-surface: ${button.surface};\n  --brand-color-accent-solid-surface-hover: ${button.hover};\n  --brand-color-accent-solid-surface-pressed: ${button.pressed};\n  --brand-color-accent-solid-foreground: ${button.foreground};\n` : ''}${heading ? `  --brand-color-heading: ${heading};\n` : ''}${extra.map(([k, sc]) => STEPS.map((s) => `  --brand-color-${k}-${s}: ${sc[s]};`).join('\n') + '\n').join('')}${radiusEntries(radius).map(([g, size, step]) => `  --brand-radius-${g}-${size}: var(--radius-${step.replace(',', '-')});\n`).join('')}  --brand-font-body: ${stack(input.fonts.body)};
  --brand-font-title: ${stack(input.fonts.title)};
}
`;
  const figma = {
    collection: '↳ brand',
    mode: input.name,
    basedOn: name,
    values: {
      /* Links back to the MyUI default, for what this brand does not set. They undo values that were copied from another mode. */
      ...Object.fromEntries(Object.entries(FIGMA_DEFAULTS).map(([k, alias]) => [`brand/color/${k}`, { alias, collection: alias.startsWith('base/') ? '∙ color' : '↳ brand', default: true }])),
      ...Object.fromEntries(STEPS.map((s) => [`brand/color/primary/${s}`, primary.scale[s]])),
      ...(accent ? Object.fromEntries(STEPS.map((s) => [`brand/color/accent/${s}`, accent.scale[s]])) : {}),
      ...(pButton ? Object.fromEntries([['', pButton], ['-dark', pButton.dark]].flatMap(([d, s]) => [['surface', s.surface], ['surface-hover', s.hover], ['surface-pressed', s.pressed], ['foreground', s.foreground]].map(([k, v]) => [`brand/color/primary-solid${d}/${k}`, v]))) : {}),
      ...(button ? { 'brand/color/accent-solid/surface': button.surface, 'brand/color/accent-solid/surface-hover': button.hover, 'brand/color/accent-solid/surface-pressed': button.pressed, 'brand/color/accent-solid/foreground': button.foreground } : {}),
      ...(heading ? { 'brand/color/heading': heading } : {}),
      ...Object.fromEntries(extra.flatMap(([k, sc]) => STEPS.map((s) => [`brand/color/${k}/${s}`, sc[s]]))),
      ...Object.fromEntries(Object.entries(shape).map(([k, v]) => [`brand/${k}`, { alias: v.alias, collection: v.collection }])),
      'brand/font/body': input.fonts.body,
      'brand/font/title': input.fonts.title,
    },
  };
  const brand = {
    ...input,
    generator: 'myui-brand 1.0',
    primary: { input: input.colors.primary, anchor: primary.anchor, scale: primary.scale, ...(pButton ? { button: pButton } : {}) },
    accent: accent ? { input: input.colors.accent, anchor: accent.anchor, scale: accent.scale, ...(button ? { button } : {}) } : null,
    ...(heading ? { heading } : {}),
    ...Object.fromEntries(extra.map(([k, sc]) => [k, { input: input.colors[k], scale: sc }])),
    ...(radius ? { radius } : {}),
    fontStacks: { body: stack(input.fonts.body), title: stack(input.fonts.title) },
    checks,
    warnings: [...(input.notes || []), ...warnings],
  };
  /* The declarations only, and the shape of the style: for brands.css, where the brand has its own data-brand value. */
  const declarations = css.slice(css.indexOf('{\n') + 2, css.lastIndexOf('}'));
  const shapeCss = Object.entries(shape).filter(([k]) => !(radius && k.startsWith('radius/') && declarations.includes(`--brand-${k.replace(/\//g, '-')}:`))).map(([k, v]) => `  --brand-${k.replace(/\//g, '-')}: ${v.css};\n`).join('');
  return { brand, css, figma, slug: brandSlug, block: `:root[data-brand="${brandSlug}"] {\n${shapeCss}${declarations}}\n` };
}

/* Several brands in one run: { "brands": [ … ] }. Every brand gets its own data-brand value in brands.css. */
export function buildBrands(list) {
  if (!Array.isArray(list) || !list.length) return { errors: ['brands must be a list with at least one brand.'] };
  const results = list.map((b) => buildBrand(b));
  const errors = results.flatMap((r, i) => (r.errors || []).map((e) => `Brand ${i + 1}${list[i]?.name ? ` (${list[i].name})` : ''}: ${e}`));
  if (errors.length) return { errors };
  const slugs = results.map((r) => r.slug);
  for (const s of slugs) {
    if (STYLES[s]) errors.push(`The brand name "${s}" is the name of a MyUI style. Pick another name.`);
    if (slugs.indexOf(s) !== slugs.lastIndexOf(s) && !errors.some((e) => e.includes(`"${s}" is used`))) errors.push(`The brand name "${s}" is used more than once.`);
  }
  if (errors.length) return { errors };
  const css = `/* ${results.map((r) => r.brand.name).join(', ')}: brands side by side. Generated by the MyUI brand skill.
   1. Load this file after @rbbds/ui/styles.css.
   2. Pick a brand with data-brand on <html>: ${slugs.map((s) => `"${s}"`).join(', ')}.
      Each block also holds the shape of its style, so you do not set "forest" or "berry".
   3. Host the fonts yourself (check the font license first). */
${results.map((r) => r.block).join('\n')}`;
  return { results, css, figma: results.map((r) => r.figma) };
}

/* ---------- CLI ---------- */
const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname);
if (isMain) {
  const [file, out = 'brand-output'] = process.argv.slice(2);
  if (!file) { console.error('Usage: node build-brand.mjs <brand-input.json> [output folder]'); process.exit(1); }
  let input;
  try { input = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { console.error(`Cannot read ${file}: ${e.message}`); process.exit(1); }
  if (Array.isArray(input.brands)) {
    const m = buildBrands(input.brands);
    if (m.errors) { console.error('The brand input is not valid:\n- ' + m.errors.join('\n- ')); process.exit(1); }
    mkdirSync(out, { recursive: true });
    writeFileSync(join(out, 'brands.json'), JSON.stringify(m.results.map((r) => r.brand), null, 2) + '\n');
    writeFileSync(join(out, 'brands.css'), m.css);
    writeFileSync(join(out, 'figma-brands.json'), JSON.stringify(m.figma, null, 2) + '\n');
    for (const r of m.results) {
      writeFileSync(join(out, `brand-${r.slug}.css`), r.css);
      console.log(`Brand "${r.brand.name}" (style ${STYLES[r.brand.style]}), data-brand="${r.slug}"`);
      for (const c of r.brand.checks) console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.label}: ${c.ratio}:1`);
      for (const w of r.brand.warnings) console.log(`NOTE  ${w}`);
    }
    console.log(`Files in ${out}/: brands.css (all brands, pick one with data-brand), ${m.results.map((r) => `brand-${r.slug}.css`).join(', ')}, brands.json, figma-brands.json`);
    process.exit(0);
  }
  const r = buildBrand(input);
  if (r.errors) { console.error('The brand input is not valid:\n- ' + r.errors.join('\n- ')); process.exit(1); }
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'brand.json'), JSON.stringify(r.brand, null, 2) + '\n');
  writeFileSync(join(out, `brand-${r.slug}.css`), r.css);
  writeFileSync(join(out, 'figma-brand.json'), JSON.stringify(r.figma, null, 2) + '\n');
  console.log(`Brand "${input.name}" (style ${STYLES[input.style]})`);
  console.log(`Primary ${input.colors.primary} is step ${r.brand.primary.anchor}.${r.brand.accent ? ` Accent ${input.colors.accent} is step ${r.brand.accent.anchor}.` : ''}`);
  if (r.brand.primary.button) console.log(`Primary button ${r.brand.primary.button.surface} with ${r.brand.primary.button.foreground} text. In Dark ${r.brand.primary.button.dark.surface} with ${r.brand.primary.button.dark.foreground} text.`);
  if (r.brand.radius) console.log(`Corners: ${Object.entries(r.brand.radius).filter(([g]) => g !== 'overlays').map(([g, v]) => `${g === 'control' ? 'buttons and fields' : 'cards and panels'} ${v.px === 'full' ? 'pill' : v.px + ' px'}`).join(', ')}.`);
  for (const c of r.brand.checks) console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.label}: ${c.ratio}:1`);
  for (const w of r.brand.warnings) console.log(`NOTE  ${w}`);
  console.log(`Files in ${out}/: brand.json, brand-${r.slug}.css, figma-brand.json`);
}
