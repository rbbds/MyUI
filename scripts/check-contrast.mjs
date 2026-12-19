// Contrast check for non-text parts (WCAG 1.4.11, 2.4.7): control borders and the active option,
// and for button labels on their fill in every state (WCAG 1.4.3).
// Resolves the tokens from tokens.css for every style (Iris, Forest, Berry) and theme (Light, Dark).
//   node scripts/check-contrast.mjs   fails (exit 1) when a pair is below its minimum
// Pairs live in PAIRS below. A background can be layered: 'a+b' is b over a over the page. Add a pair when a part only shows itself through a color.
import { readTokens } from './lib/tokens.mjs';

const MIN = 3, TEXT = 4.5;
const SURFACES = ['color-surface-primary', 'color-surface-secondary'];
const PAIRS = [
  ...['input-border-default', 'selection-border-default', 'code-input-border', 'toggle-track-off'].flatMap((fg) => SURFACES.map((bg) => [fg, bg])),
  ['menu-item-border-active', 'menu-item-surface-hover'],
  ['command-item-border-active', 'command-item-surface-active'],
  // L5: the ring of the current option in Button group and Pagination, on the page and on its own fill.
  ...['button-group', 'pagination'].flatMap((c) => [...SURFACES, `${c}-surface-current`].map((bg) => [`${c}-border-current`, bg])),
  // Carousel dots only show themselves through a color, 3:1 on the page.
  ...['carousel-dot-surface', 'carousel-dot-surface-hover', 'carousel-dot-surface-current'].flatMap((fg) => SURFACES.map((bg) => [fg, bg])),
  // Chart series only show themselves through a color, 3:1 on the page.
  ...['chart-series-1', 'chart-series-2', 'chart-series-3', 'chart-series-4', 'chart-series-5', 'chart-series-6', 'chart-remainder'].flatMap((fg) => SURFACES.map((bg) => [fg, bg])),
  // The sparkline in a Metric card only shows itself through a color, 3:1 on the card.
  ['metric-card-sparkline-stroke', 'metric-card-surface'],
  // Marketing: small texts 4.5:1 on their surface, icons and big numbers 3:1.
  ...[['section-header-foreground-eyebrow', 'color-surface-primary'], ['section-header-foreground-eyebrow', 'color-surface-secondary'], ['pricing-card-foreground-period', 'pricing-card-surface'], ['pricing-card-foreground-feature', 'pricing-card-surface'], ['testimonial-foreground-role', 'testimonial-surface'], ['testimonial-foreground-quote', 'testimonial-surface'], ['stat-foreground-label', 'color-surface-primary'], ['icon-list-foreground-text', 'color-surface-primary'], ['cta-section-foreground-text', 'cta-section-surface'], ['code-block-foreground-code', 'code-block-surface'], ['skip-link-foreground', 'skip-link-surface'], ['feature-item-number-foreground', 'feature-item-number-surface']].map(([fg, bg]) => [fg, bg, TEXT]),
  ...[['stat-foreground-value', 'color-surface-primary'], ['icon-list-icon', 'color-surface-primary'], ['pricing-card-icon', 'pricing-card-surface'], ['pricing-card-border-featured', 'pricing-card-surface']],
  // Footer texts on the footer, 4.5:1.
  ...['footer-foreground-heading', 'footer-foreground-link', 'footer-foreground-link-hover', 'footer-foreground-text'].map((fg) => [fg, 'footer-surface', TEXT]),
  // The focus ring and the focus border of a field on every surface, 3:1.
  ...['effect-border-focus', 'input-border-focus'].flatMap((fg) => SURFACES.map((bg) => [fg, bg])),
  // Button label on its own fill, 4.5:1. Transparent fills (tertiary, link) fall through to the page.
  ...['primary', 'accent', 'secondary', 'tertiary', 'link', 'primary-destructive', 'secondary-destructive', 'tertiary-destructive', 'link-destructive']
    .flatMap((h) => ['default', 'hover', 'pressed'].map((st) => [`button-${h}-foreground-${st}`, `button-${h}-surface-${st}`, TEXT])),
  // Tier pricing table: texts and the marker on the active row. The saving is green on a normal row only;
  // on the active row it takes the primary text color, because green on the tint is below 4.5:1.
  ['tier-pricing-foreground-saving', 'table-surface', TEXT],
  ...['table-surface', 'table-surface-selected'].flatMap((bg) => ['table-foreground-primary', 'button-link-foreground-default'].map((fg) => [fg, bg, TEXT])),
  // A row only has the hover color while its button is hovered, and the button then has its hover color.
  ['button-link-foreground-hover', 'table-surface-hover', TEXT],
  ['tier-pricing-border-active', 'table-surface-selected'],
  // Selection card: the meta line keeps the text color on a disabled card, because it carries the reason.
  ...['selection-card-surface', 'selection-card-surface-checked', 'selection-card-surface-disabled'].map((bg) => ['selection-card-foreground-text', bg, TEXT]),
  // List: title and description on the list, on a hovered row and on a selected row; the selected title on its tint, 4.5:1.
  ...['list-surface', 'list-item-surface-hover', 'list-item-surface-selected'].flatMap((bg) => ['list-foreground-title', 'list-foreground-description'].map((fg) => [fg, bg, TEXT])),
  ['list-foreground-title-selected', 'list-item-surface-selected', TEXT],
  ['list-foreground-icon', 'list-surface'],
  // Step list: header texts on the list and on a hovered header (4.5:1); the number or icon on its indicator; the chevron (3:1).
  ...['step-list-surface', 'step-list-header-surface-hover'].flatMap((bg) => ['step-list-foreground-title', 'step-list-foreground-summary', 'step-list-foreground-message', 'step-list-foreground-message-warning', 'step-list-foreground-message-error'].map((fg) => [fg, bg, TEXT])),
  ...['todo', 'current', 'complete', 'neutral'].map((s) => [`step-list-indicator-foreground-${s}`, `step-list-indicator-surface-${s}`, TEXT]),
  ...['warning', 'error'].map((s) => [`step-list-indicator-foreground-${s}`, `step-list-indicator-surface-${s}`]),
  ['step-list-foreground-icon', 'step-list-surface'],
  // Media tile: name, meta and status texts on a tile, a hovered tile and a selected tile; the upload texts, also on drag over (4.5:1). The upload tile shows hover in its border. Preview icon (3:1).
  ...['media-tile-surface', 'media-tile-surface-hover', 'media-tile-surface-selected'].flatMap((bg) => ['media-tile-foreground-name', 'media-tile-foreground-meta', 'media-tile-status-foreground', 'media-tile-status-foreground-success', 'media-tile-status-foreground-warning', 'media-tile-status-foreground-error'].map((fg) => [fg, bg, TEXT])),
  ...['media-tile-upload-foreground-action', 'media-tile-upload-foreground-text'].flatMap((fg) => ['media-tile-surface', 'media-tile-upload-surface-active'].map((bg) => [fg, bg, TEXT])),
  ['media-tile-preview-icon', 'media-tile-preview-surface'],
  // The meta line keeps its color on a disabled tile, because it can hold the reason.
  ['media-tile-foreground-meta', 'media-tile-surface-disabled', TEXT],
  // Variant picker names and reasons; File upload item status lines (4.5:1).
  ['variant-foreground-name', 'variant-surface', TEXT], ['variant-foreground-reason', 'variant-surface', TEXT],
  ...['file-upload-status-foreground', 'file-upload-status-foreground-success', 'file-upload-status-foreground-warning'].map((fg) => [fg, 'file-upload-surface', TEXT]),
  // Price breakdown: all texts on its surface (4.5:1), including the greyed amounts while calculating; the status icon (3:1).
  ...['price-breakdown-foreground-title', 'price-breakdown-foreground', 'price-breakdown-foreground-detail', 'price-breakdown-foreground-total', 'price-breakdown-foreground-pending', 'price-breakdown-status-foreground', 'price-breakdown-status-foreground-text', 'price-breakdown-status-foreground-final'].map((fg) => [fg, 'price-breakdown-surface', TEXT]),
  ['price-breakdown-status-icon', 'price-breakdown-surface'],
  // Action bar: label, hint, amount and the greyed amount while calculating (4.5:1); the spinner (3:1).
  ...['action-bar-foreground-label', 'action-bar-foreground-hint', 'action-bar-foreground-amount', 'action-bar-foreground-pending'].map((fg) => [fg, 'action-bar-surface', TEXT]),
  ['action-bar-icon', 'action-bar-surface'],
  // Elevation: texts on a lifted surface, with the overlay that makes it lighter in Dark (bg 'a+b' = b over a), 4.5:1.
  ...['card-foreground-title', 'card-foreground-text', 'card-foreground-meta', 'button-link-foreground-default'].flatMap((fg) => ['sm', 'md', 'lg'].map((k) => [fg, `card-surface+effect-elevation-overlay-${k}`, TEXT])),
  ...['product-card-foreground-title', 'product-card-foreground-meta'].map((fg) => [fg, 'product-card-surface+effect-elevation-overlay-md', TEXT]),
  ...['pricing-card-foreground-name', 'pricing-card-foreground-description', 'pricing-card-foreground-feature', 'pricing-card-foreground-period', 'pricing-card-foreground-price', 'pricing-card-foreground-list-title'].map((fg) => [fg, 'pricing-card-surface+effect-elevation-overlay-lg', TEXT]),
  // Shader backgrounds only mix these four colors, so text that is readable on each of them is readable on the shader (4.5:1).
  ...['color-foreground-primary', 'color-foreground-secondary', 'button-link-foreground-default'].flatMap((fg) => [1, 2, 3, 4].map((n) => [fg, `shader-color-${n}`, TEXT])),
  // Field: the success message on the page and the value of a read-only field, 4.5:1. The success border 3:1.
  ...SURFACES.flatMap((bg) => [['input-foreground-success', bg, TEXT], ['input-foreground-value', `${bg}+input-surface-readonly`, TEXT], ['input-border-success', bg]]),
  // Text link: link and hover colors on the page, 4.5:1. The underline marks the link, not only the color.
  ...SURFACES.flatMap((bg) => ['text-link-foreground-default', 'text-link-foreground-hover', 'text-link-focus-color'].map((fg) => [fg, bg, fg === 'text-link-focus-color' ? MIN : TEXT])),
  // Badge: text on the solid fill 4.5:1; the outline text on the page 4.5:1 (the subtle text already has pairs on its own fill).
  ...['gray', 'brand', 'error', 'warning', 'success', 'info'].flatMap((c) => [[`badge-${c}-solid-foreground`, `badge-${c}-solid-surface`, TEXT], ...SURFACES.map((bg) => [`badge-${c}-foreground`, bg, TEXT])]),
];

const { values } = readTokens();
const BRANDS = ['default', 'brand:forest', 'brand:berry'];
const THEMES = ['default', 'theme:dark'];
const label = { default: '', 'brand:forest': 'Forest', 'brand:berry': 'Berry', 'theme:dark': 'Dark' };

const resolve = (name, brand, theme, depth = 0) => {
  const modes = values[name];
  if (!modes || depth > 20) throw new Error(`Unknown token --${name}`);
  const v = (theme !== 'default' && modes[theme]) || (brand !== 'default' && modes[brand]) || modes.default;
  const ref = v.match(/^var\(--([\w-]+)\)$/);
  return ref ? resolve(ref[1], brand, theme, depth + 1) : v;
};
const parse = (c) => {
  const hex = c.match(/^#([0-9a-f]{6})$/i);
  if (hex) return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16) / 255).concat(1);
  const rgba = c.match(/^rgba?\(([^)]+)\)$/);
  if (rgba) { const [r, g, b, a = 1] = rgba[1].split(',').map(Number); return [r / 255, g / 255, b / 255, a]; }
  throw new Error(`Not a color: ${c}`);
};
const over = (fg, bg) => fg.slice(0, 3).map((x, i) => x * fg[3] + bg[i] * (1 - fg[3])).concat(1);
const lum = ([r, g, b]) => [r, g, b].map((u) => (u <= 0.03928 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4)).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const fails = [];
const rows = [];
for (const [fg, bg, min = MIN] of PAIRS) {
  const cells = [];
  for (const theme of THEMES) for (const brand of BRANDS) {
    const page = parse(resolve('color-surface-primary', brand, theme));
    const b = bg.split('+').reduce((under, layer) => over(parse(resolve(layer, brand, theme)), under), page);
    const f = over(parse(resolve(fg, brand, theme)), b);
    const r = ratio(f, b);
    cells.push(r);
    if (r < min) fails.push(`--${fg} on --${bg} (${[label[brand] || 'Iris', label[theme] || 'Light'].join(', ')}): ${r.toFixed(2)}:1, needs ${min}:1`);
  }
  rows.push(`  ${`--${fg} on --${bg}`.padEnd(62)} min ${Math.min(...cells).toFixed(2)}:1${min === MIN ? '' : ` (needs ${min}:1)`}`);
}
console.log(`Contrast (minimum ${MIN}:1, button labels ${TEXT}:1, Iris/Forest/Berry x Light/Dark):\n${rows.join('\n')}`);
if (fails.length) { console.error(`\n${fails.length} below the minimum:\n  ${fails.join('\n  ')}`); process.exit(1); }
