import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { Copy, Download, Search, Upload } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { Input } from '../../components/Form/Input';
import { Textarea } from '../../components/Form/Textarea';
import { Select } from '../../components/Form/Select';
import { SelectionCard, SelectionCardGroup } from '../../components/Selection/SelectionCard';
import { Toggle } from '../../components/Selection/Checkbox';
import { Alert } from '../../components/Overlay/Alert';
import { Card } from '../../components/Content/Content';
import { Badge } from '../../components/Display/Display';
import { Header } from '../../components/Navigation/AppShell';
import { accentButtonColors, brandScale, contrast, DARK_SURFACE, neutralScale, primaryButtonColors, radiusEntries, radiusFor, STATUS, STATUS_TEXT, STEPS, type AccentButton, type PrimaryButtonInput, type Step } from './color';

/* Optional colors: empty = keep the MyUI default. */
const EXTRA = ['heading', 'neutral', ...STATUS] as const;
type Extra = (typeof EXTRA)[number];
const EXTRA_LABEL: Record<Extra, string> = { heading: 'Heading color', neutral: 'Gray tint', success: 'Success', warning: 'Warning', error: 'Error', info: 'Information' };
const EXTRA_HINT: Record<Extra, string> = { heading: 'Titles in Light. In Dark titles keep the light text color.', neutral: 'Text, borders and backgrounds get the hue of this color.', success: 'Default: green.', warning: 'Default: orange.', error: 'Default: red. Also the destructive button.', info: 'Default: blue.' };
const isHex6 = (v: string) => /^#[0-9a-f]{6}$/i.test(v);
import './BrandBuilder.css';

/* Styles = the brand modes in Figma (↳ brand) and the data-brand blocks in tokens.css. */
const STYLES = [
  { id: 'iris', name: 'Iris', shape: 'Soft', text: 'Small rounded corners and calm titles. This is the default.' },
  { id: 'forest', name: 'Forest', shape: 'Square', text: 'Straight corners. Clean and businesslike.' },
  { id: 'berry', name: 'Berry', shape: 'Round', text: 'Round buttons and fields, heavy titles and 2 px borders.' },
] as const;
type StyleId = (typeof STYLES)[number]['id'];
const STYLE_COLOR: Record<StyleId, string> = { iris: '#4f46e0', forest: '#176f42', berry: '#c21d67' };
/* Accent: one bright yellow for every style. Buttons use accent 400 with dark text (gray 900), unless "exact accent color" is on. */
const STYLE_ACCENT: Record<StyleId, string> = { iris: '#facc15', forest: '#facc15', berry: '#facc15' };

/* Free Google Fonts; self-host them in a project with @fontsource. */
const FONTS = ['Inter', 'DM Sans', 'Manrope', 'Work Sans', 'Nunito Sans', 'Source Sans 3', 'Open Sans', 'Lato', 'Roboto', 'Poppins', 'Montserrat', 'Plus Jakarta Sans', 'Figtree', 'Source Serif 4', 'Merriweather', 'Lora', 'Playfair Display', 'Fraunces'];
const SERIF = new Set(['Source Serif 4', 'Merriweather', 'Lora', 'Playfair Display', 'Fraunces']);
const stack = (f: string) => (SERIF.has(f) ? `"${f}", ui-serif, Georgia, serif` : `"${f}", ui-sans-serif, system-ui, sans-serif`);
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-brand';

function loadGoogleFont(family: string) {
  if (family === 'Inter') return; // already loaded in Storybook
  const id = `bb-font-${slug(family)}`;
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@400;500;600;700;800&display=swap`;
  document.head.appendChild(link);
}

export function BrandBuilder() {
  const [name, setName] = useState('My brand');
  const [style, setStyle] = useState<StyleId>('iris');
  const [color, setColor] = useState(STYLE_COLOR.iris);
  const [hexText, setHexText] = useState(STYLE_COLOR.iris);
  const [accent, setAccent] = useState(STYLE_ACCENT.iris);
  const [accentText, setAccentText] = useState(STYLE_ACCENT.iris);
  const [accentExact, setAccentExact] = useState(false);
  const [accentOverride, setAccentOverride] = useState<Partial<AccentButton>>({});
  const [buttonOwn, setButtonOwn] = useState(false);
  const [buttonColor, setButtonColor] = useState('#111111');
  const [buttonText, setButtonText] = useState('#111111');
  const [buttonOverride, setButtonOverride] = useState<PrimaryButtonInput>({});
  const [cornerControl, setCornerControl] = useState('');
  const [cornerContainer, setCornerContainer] = useState('');
  const [extra, setExtra] = useState<Record<Extra, string>>({ heading: '', neutral: '', success: '', warning: '', error: '', info: '' });
  const [body, setBody] = useState('Inter');
  const [title, setTitle] = useState('Inter');
  const [logo, setLogo] = useState<string | null>(null);
  const [showDark, setShowDark] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);
  const [extraFonts, setExtraFonts] = useState<string[]>([]);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState<string | undefined>();
  const [imported, setImported] = useState<string | null>(null);
  const fontOptions = [...FONTS, ...extraFonts.filter((f) => !FONTS.includes(f))].map((f) => ({ value: f, label: f }));

  const result = useMemo(() => brandScale(color), [color]);
  const scale = result?.scale;
  const accentResult = useMemo(() => brandScale(accent), [accent]);
  const accentScale = accentResult?.scale;
  /* Exact accent color on buttons: sets --brand-color-accent-solid-*. Off = accent 400 with dark text (the default). */
  const accentBtn = useMemo(() => (accentExact ? accentButtonColors(accent, accentOverride) : null), [accentExact, accent, accentOverride]);

  /* Primary button in its own color: sets --brand-color-primary-solid-* (Light) and -dark-* (Dark). Off = primary 600 with white text. */
  const primaryBtn = useMemo(() => (buttonOwn ? primaryButtonColors(color, { ...buttonOverride, surface: buttonColor }) : null), [buttonOwn, color, buttonColor, buttonOverride]);
  /* Corners: a number of px from 0 to 40, or "full" for buttons and fields. Empty = the corners of the style. */
  const px = (v: string) => (/^\d{1,2}$/.test(v.trim()) && Number(v) <= 40 ? Number(v) : undefined);
  const cornerControlValue = cornerControl.trim().toLowerCase() === 'full' ? 'full' as const : px(cornerControl);
  const radius = useMemo(() => radiusFor({ control: cornerControlValue, container: px(cornerContainer) }), [cornerControlValue, cornerContainer]);
  const corners = useMemo(() => radiusEntries(radius), [radius]);

  /* Grays and status colors: only the ones that are filled in. They set --brand-color-<name>-*. */
  const heading = isHex6(extra.heading.trim()) ? extra.heading.trim().toLowerCase() : null;
  const extraScales = useMemo(() => EXTRA.flatMap((k) => { const v = extra[k].trim().toLowerCase(); if (k === 'heading' || !isHex6(v)) return []; const sc = k === 'neutral' ? neutralScale(v) : brandScale(v)?.scale; return sc ? [[k, sc] as [Exclude<Extra, 'heading'>, Record<Step, string>]] : []; }), [extra]);

  /* Apply to the whole preview: tokens are computed on <html>, so overrides must live there. */
  useEffect(() => {
    const root = document.documentElement;
    const prevBrand = root.getAttribute('data-brand');
    if (style === 'iris') root.removeAttribute('data-brand'); else root.setAttribute('data-brand', style);
    const props: [string, string][] = [['--brand-font-body', stack(body)], ['--brand-font-title', stack(title)]];
    if (scale) STEPS.forEach((s) => props.push([`--brand-color-primary-${s}`, scale[s]]));
    if (accentScale) STEPS.forEach((s) => props.push([`--brand-color-accent-${s}`, accentScale[s]]));
    if (accentBtn) props.push(['--brand-color-accent-solid-surface', accentBtn.surface], ['--brand-color-accent-solid-surface-hover', accentBtn.hover], ['--brand-color-accent-solid-surface-pressed', accentBtn.pressed], ['--brand-color-accent-solid-foreground', accentBtn.foreground]);
    if (primaryBtn) ([['', primaryBtn], ['-dark', primaryBtn.dark]] as const).forEach(([d, s]) => props.push([`--brand-color-primary-solid${d}-surface`, s.surface], [`--brand-color-primary-solid${d}-surface-hover`, s.hover], [`--brand-color-primary-solid${d}-surface-pressed`, s.pressed], [`--brand-color-primary-solid${d}-foreground`, s.foreground]));
    corners.forEach(([g, size, step]) => props.push([`--brand-radius-${g}-${size}`, `var(--radius-${step.replace(',', '-')})`]));
    if (heading) props.push(['--brand-color-heading', heading]);
    extraScales.forEach(([k, sc]) => STEPS.forEach((s) => props.push([`--brand-color-${k}-${s}`, sc[s]])));
    props.forEach(([k, v]) => root.style.setProperty(k, v));
    loadGoogleFont(body);
    loadGoogleFont(title);
    return () => {
      props.forEach(([k]) => root.style.removeProperty(k));
      if (prevBrand) root.setAttribute('data-brand', prevBrand); else root.removeAttribute('data-brand');
    };
  }, [style, scale, accentScale, accentBtn, primaryBtn, corners, heading, extraScales, body, title]);

  useEffect(() => () => { if (logo) URL.revokeObjectURL(logo); }, [logo]);

  const pickStyle = (id: StyleId) => {
    // keep a color the user picked; only follow the style color while it is still a style default
    if (Object.values(STYLE_COLOR).includes(color)) { setColor(STYLE_COLOR[id]); setHexText(STYLE_COLOR[id]); }
    if (Object.values(STYLE_ACCENT).includes(accent)) { setAccent(STYLE_ACCENT[id]); setAccentText(STYLE_ACCENT[id]); }
    setStyle(id);
  };
  const onHex = (v: string) => {
    setHexText(v);
    const h = v.startsWith('#') ? v : `#${v}`;
    if (/^#[0-9a-f]{6}$/i.test(h)) setColor(h.toLowerCase());
  };
  const onAccent = (v: string) => {
    setAccentText(v);
    const h = v.startsWith('#') ? v : `#${v}`;
    if (/^#[0-9a-f]{6}$/i.test(h)) { setAccent(h.toLowerCase()); setAccentOverride({}); }
  };
  /* brand.json from the myui-brand skill: the input file or the full output (both have name, style, colors and fonts). */
  const applyBrandJson = (text: string) => {
    let data: { name?: unknown; style?: unknown; colors?: { primary?: unknown; accent?: unknown; accentButton?: unknown; primaryButton?: unknown }; radius?: unknown; fonts?: { body?: unknown; title?: unknown } };
    try { data = JSON.parse(text); } catch { setImportError('This is not valid JSON. Paste the whole brand.json or brand-input.json.'); return; }
    const hex = (v: unknown) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
    const styleId = STYLES.find((st) => st.id === data.style)?.id;
    if (!styleId || !hex(data.colors?.primary) || typeof data.fonts?.body !== 'string' || typeof data.fonts?.title !== 'string') {
      setImportError('Some values are missing. You need style (iris, forest or berry), colors.primary as a hex code, and fonts.body and fonts.title.');
      return;
    }
    const primary = (data.colors!.primary as string).toLowerCase();
    const acc = hex(data.colors!.accent) ? (data.colors!.accent as string).toLowerCase() : null;
    const fb = data.fonts!.body as string, ft = data.fonts!.title as string;
    setExtraFonts((prev) => [...new Set([...prev, fb, ft])]);
    if (typeof data.name === 'string' && data.name.trim()) setName(data.name);
    setStyle(styleId);
    setColor(primary); setHexText(primary);
    if (acc) { setAccent(acc); setAccentText(acc); }
    const cols = data.colors as Record<string, unknown>;
    setExtra(Object.fromEntries(EXTRA.map((k) => [k, hex(cols[k]) ? (cols[k] as string).toLowerCase() : ''])) as Record<Extra, string>);
    const ab = data.colors!.accentButton;
    if (acc && ab && typeof ab === 'object' && !Array.isArray(ab)) {
      const o: Partial<AccentButton> = {};
      for (const k of ['surface', 'hover', 'pressed', 'foreground'] as const) { const v = (ab as Record<string, unknown>)[k]; if (hex(v)) o[k] = (v as string).toLowerCase(); }
      setAccentExact(true); setAccentOverride(o);
    } else { setAccentExact(false); setAccentOverride({}); }
    const pb = data.colors!.primaryButton;
    if (pb && typeof pb === 'object' && !Array.isArray(pb)) {
      const KEYS = ['surface', 'hover', 'pressed', 'foreground'] as const;
      const read = (src: unknown) => { const o: Partial<Record<(typeof KEYS)[number], string>> = {}; if (src && typeof src === 'object') for (const k of KEYS) { const v = (src as Record<string, unknown>)[k]; if (hex(v)) o[k] = (v as string).toLowerCase(); } return o; };
      const o = read(pb), dark = read((pb as Record<string, unknown>).dark);
      const surface = o.surface || primary;
      setButtonOwn(true); setButtonColor(surface); setButtonText(surface);
      setButtonOverride({ hover: o.hover, pressed: o.pressed, foreground: o.foreground, ...(Object.keys(dark).length ? { dark } : {}) });
    } else { setButtonOwn(false); setButtonOverride({}); }
    const rad = data.radius && typeof data.radius === 'object' ? data.radius as Record<string, unknown> : {};
    const corner = (v: unknown) => (v === 'full' ? 'full' : typeof v === 'number' && v >= 0 && v <= 40 ? String(v) : typeof v === 'object' && v && 'input' in v ? String((v as { input: unknown }).input) : '');
    setCornerControl(corner(rad.control)); setCornerContainer(corner(rad.container ?? rad.containers).replace('full', ''));
    setBody(fb); setTitle(ft);
    setImportError(undefined);
    setImported(typeof data.name === 'string' ? data.name : 'brand');
  };
  const onImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const text = await f.text();
    setImportText(text);
    applyBrandJson(text);
    e.target.value = '';
  };

  const onLogo = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setLogo(URL.createObjectURL(f));
  };

  /* Checks: button text on 600 (Light), links 600 on white, links 400 on dark surface. */
  const checks = scale ? [
    ...(primaryBtn
      ? ([['', primaryBtn, '#ffffff'], [' in Dark', primaryBtn.dark, DARK_SURFACE]] as const).flatMap(([where, s, page]) => [
        ...(['surface', 'hover', 'pressed'] as const).map((k) => ({ label: `Text on a primary button${where}${k === 'surface' ? '' : `, ${k}`} (${s.foreground} on ${s[k]})`, ratio: contrast(s.foreground, s[k]) })),
        { label: `Primary button against the page${where} (${s.surface})`, ratio: contrast(s.surface, page), min: 3 },
      ])
      : [{ label: 'White text on a button (primary 600)', ratio: contrast('#ffffff', scale['600']) }]),
    { label: 'Link on white (primary 600)', ratio: contrast(scale['600'], '#ffffff') },
    { label: 'Link in Dark (primary 400 on dark)', ratio: contrast(scale['400'], '#0b0f17') },
    ...(accentScale && accentBtn ? (['surface', 'hover', 'pressed'] as const).map((k) => ({ label: `Text on an accent button${k === 'surface' ? '' : `, ${k}`} (${accentBtn.foreground} on ${accentBtn[k]})`, ratio: contrast(accentBtn.foreground, accentBtn[k]) })) : accentScale ? [{ label: 'Dark text on an accent button (gray 900 on accent 400)', ratio: contrast('#101828', accentScale['400']) }] : []),
    ...(accentScale ? [{ label: 'Accent text on white (accent 700)', ratio: contrast(accentScale['700'], '#ffffff') }] : []),
    ...(heading ? [{ label: 'Heading on white', ratio: contrast(heading, '#ffffff') }] : []),
    ...extraScales.flatMap(([k, sc]): { label: string; ratio: number; min?: number }[] => k === 'neutral'
      ? [{ label: 'Text on white (neutral 900)', ratio: contrast(sc['900'], '#ffffff') }, { label: 'Light text on white (neutral 500)', ratio: contrast(sc['500'], '#ffffff') }, { label: 'Text on the dark background (neutral 50 on neutral 950)', ratio: contrast(sc['50'], sc['950']) }, { label: 'Field border on white (neutral 400)', ratio: contrast(sc['400'], '#ffffff'), min: 3 }]
      : [{ label: `${EXTRA_LABEL[k]} text on white (${k} ${STATUS_TEXT[k]})`, ratio: contrast(sc[STATUS_TEXT[k]], '#ffffff') }, ...(k === 'error' ? [{ label: 'White text on a destructive button (error 600)', ratio: contrast('#ffffff', sc['600']) }] : [])]),
  ] as { label: string; ratio: number; min?: number }[] : [];
  const failing = checks.filter((c) => c.ratio < (c.min ?? 4.5));

  const brandSlug = slug(name);
  const selector = style === 'iris' ? ':root' : `:root[data-brand="${style}"]`;
  const fontPkgs = [...new Set([body, title])].filter((f) => f !== 'Inter').map((f) => `@fontsource/${slug(f)}`);
  const css = scale ? `/* ${name}: brand based on the style ${STYLES.find((s) => s.id === style)!.name} (${STYLES.find((s) => s.id === style)!.shape.toLowerCase()}).
   1. Load this file after @rbbds/ui/styles.css.
${style === 'iris' ? '   2. You do not need data-brand: Iris is the default.' : `   2. Put data-brand="${style}" on <html>.`}
${fontPkgs.length ? `   3. Host the fonts yourself: npm i ${fontPkgs.join(' ')} and import the weights 400, 500, 600 and 700.` : '   3. Inter: npm i @fontsource-variable/inter'} */
${selector} {
${STEPS.map((s) => `  --brand-color-primary-${s}: ${scale[s]};`).join('\n')}${primaryBtn ? '\n' + ([['', primaryBtn], ['-dark', primaryBtn.dark]] as const).map(([d, s]) => `  --brand-color-primary-solid${d}-surface: ${s.surface};\n  --brand-color-primary-solid${d}-surface-hover: ${s.hover};\n  --brand-color-primary-solid${d}-surface-pressed: ${s.pressed};\n  --brand-color-primary-solid${d}-foreground: ${s.foreground};`).join('\n') : ''}
${accentScale ? STEPS.map((s) => `  --brand-color-accent-${s}: ${accentScale[s]};`).join('\n') : ''}${accentBtn ? `\n  --brand-color-accent-solid-surface: ${accentBtn.surface};\n  --brand-color-accent-solid-surface-hover: ${accentBtn.hover};\n  --brand-color-accent-solid-surface-pressed: ${accentBtn.pressed};\n  --brand-color-accent-solid-foreground: ${accentBtn.foreground};` : ''}${heading ? `\n  --brand-color-heading: ${heading};` : ''}${extraScales.map(([k, sc]) => '\n' + STEPS.map((s) => `  --brand-color-${k}-${s}: ${sc[s]};`).join('\n')).join('')}${corners.map(([g, size, step]) => `\n  --brand-radius-${g}-${size}: var(--radius-${step.replace(',', '-')});`).join('')}
  --brand-font-body: ${stack(body)};
  --brand-font-title: ${stack(title)};
}
` : '';
  const figma = scale ? JSON.stringify({
    collection: '↳ brand',
    mode: name,
    basedOn: STYLES.find((s) => s.id === style)!.name,
    values: { ...Object.fromEntries(STEPS.map((s) => [`brand/color/primary/${s}`, scale[s]])), ...(accentScale ? Object.fromEntries(STEPS.map((s) => [`brand/color/accent/${s}`, accentScale[s]])) : {}), ...(accentBtn ? { 'brand/color/accent-solid/surface': accentBtn.surface, 'brand/color/accent-solid/surface-hover': accentBtn.hover, 'brand/color/accent-solid/surface-pressed': accentBtn.pressed, 'brand/color/accent-solid/foreground': accentBtn.foreground } : {}), ...(primaryBtn ? Object.fromEntries(([['', primaryBtn], ['-dark', primaryBtn.dark]] as const).flatMap(([d, s]) => [['surface', s.surface], ['surface-hover', s.hover], ['surface-pressed', s.pressed], ['foreground', s.foreground]].map(([k, v]) => [`brand/color/primary-solid${d}/${k}`, v]))) : {}), ...(heading ? { 'brand/color/heading': heading } : {}), ...Object.fromEntries(extraScales.flatMap(([k, sc]) => STEPS.map((s) => [`brand/color/${k}/${s}`, sc[s]]))), ...Object.fromEntries(corners.map(([g, size, step]) => [`brand/radius/${g}/${size}`, { alias: `radius/${step}`, collection: '∙ border' }])), 'brand/font/body': body, 'brand/font/title': title },
  }, null, 2) : '';

  const copy = async (what: string, text: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(what); setTimeout(() => setCopied(null), 2000); } catch { setCopied('error'); }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([css], { type: 'text/css' }));
    const a = document.createElement('a');
    a.href = url; a.download = `brand-${brandSlug}.css`; a.click();
    URL.revokeObjectURL(url);
  };

  const preview = (mode: string) => (
    <div className="bb-preview__screen">
      <Header
        label={`Main menu example ${mode}`}
        logo={logo ? <img src={logo} alt={name} className="bb-logo" /> : <span className="bb-wordmark">{name}</span>}
        links={[{ label: 'Overview', href: '#', current: true }, { label: 'Products', href: '#' }]}
        actions={<Button size="sm">Log in</Button>}
      />
      <div className="bb-preview__body">
        <div className="bb-preview__intro">
          <Badge color="brand">New</Badge>
          <h2 className="bb-h">Welcome to {name}</h2>
          <p className="bb-p">This is how your brand looks in the MyUI components.</p>
          <div className="bb-row"><Button>Get started</Button><Button hierarchy="accent">Add to cart</Button><Button hierarchy="secondary">Learn more</Button><Button hierarchy="link">See examples</Button></div>
        </div>
        <div className="bb-grid">
          <div className="bb-stack">
            <Input label="Search" placeholder="What are you looking for?" iconLeading={<Search />} />
            <Select label="Topic" options={[{ value: 'a', label: 'General question' }, { value: 'b', label: 'Complaint' }]} />
            <Toggle label="Keep me updated" defaultChecked />
            <Alert color="brand" title="Good to know">You can change your choice later.</Alert>
          </div>
          <Card meta="News · 3 min read" title="A brand that fits everywhere" description="Colors, fonts and shapes from one source." actions={<Button hierarchy="link">Read more</Button>} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="bb">
      <div className="bb-intro">
        <h1 className="bb-h1">Brand builder</h1>
        <p className="bb-p">Pick a style, fill in your brand and take the CSS to your project. The style sets the shape (corners, borders, font weight). You set the colors, fonts and logo.</p>
      </div>

      <div className="bb-layout">
        <form className="bb-form" onSubmit={(e) => e.preventDefault()} aria-label="Brand">
          <details className="bb-import">
            <summary className="bb-legend">Import brand.json</summary>
            <p className="bb-note">From the myui-brand skill: paste brand-input.json or brand.json, or pick the file. The fields below are filled in for you.</p>
            <Textarea label="brand.json" value={importText} onChange={(e) => setImportText(e.target.value)} error={importError} rows={6} />
            <div className="bb-row">
              <Button size="sm" onClick={() => applyBrandJson(importText)} disabled={!importText.trim()}>Apply</Button>
              <label className="bb-file">
                <Upload aria-hidden="true" />
                <span>Choose file</span>
                <input type="file" accept="application/json,.json" onChange={onImportFile} className="rb-visually-hidden" />
              </label>
            </div>
            {imported && !importError && <Alert color="success" title={`Imported ${imported}`}>Check the colors and fonts, then copy the CSS or the Figma values below.</Alert>}
          </details>

          <Input label="Brand name" value={name} onChange={(e) => setName(e.target.value)} hint={`Becomes brand-${brandSlug}.css and the mode name in Figma.`} />

          <SelectionCardGroup legend="Style" columns={1}>
            {STYLES.map((s) => (
              <SelectionCard key={s.id} name="bb-style" value={s.id} checked={style === s.id} onChange={() => pickStyle(s.id)} title={`${s.name}: ${s.shape.toLowerCase()}`} description={s.text} />
            ))}
          </SelectionCardGroup>

          <fieldset className="bb-fieldset">
            <legend className="bb-legend">Primary color</legend>
            <div className="bb-color">
              <input type="color" aria-label="Pick the primary color" value={color} onChange={(e) => { setColor(e.target.value); setHexText(e.target.value); }} />
              <Input label="Primary hex code" hideLabel value={hexText} onChange={(e) => onHex(e.target.value)} error={hexText && !/^#?[0-9a-f]{6}$/i.test(hexText) ? 'Use 6 characters, for example #0e7c66.' : undefined} />
            </div>
            {scale && (
              <ol className="bb-scale" aria-label="Generated primary scale">
                {STEPS.map((s) => (
                  <li key={s} className={s === result!.anchor ? 'is-anchor' : undefined} title={`${s}: ${scale[s]}`}>
                    <span style={{ background: scale[s] }} />
                    <small>{s}</small>
                  </li>
                ))}
              </ol>
            )}
            <p className="bb-note">Your color is step {result?.anchor}. The other steps are calculated. Buttons use 600. Links in Dark use 400.</p>
            <Toggle label="Give the primary button its own color" checked={buttonOwn} onChange={(e) => { setButtonOwn(e.target.checked); if (!e.target.checked) setButtonOverride({}); }} />
            {buttonOwn && (
              <div className="bb-color">
                <input type="color" aria-label="Pick the primary button color" value={buttonColor} onChange={(e) => { setButtonColor(e.target.value); setButtonText(e.target.value); setButtonOverride({}); }} />
                <Input label="Primary button hex code" hideLabel value={buttonText} onChange={(e) => { const v = e.target.value; setButtonText(v); const h = v.startsWith('#') ? v : `#${v}`; if (/^#[0-9a-f]{6}$/i.test(h)) { setButtonColor(h.toLowerCase()); setButtonOverride({}); } }} error={buttonText && !/^#?[0-9a-f]{6}$/i.test(buttonText) ? 'Use 6 characters, for example #111111.' : undefined} />
              </div>
            )}
            <p className="bb-note">{primaryBtn ? `The primary button is ${primaryBtn.surface} with ${primaryBtn.foreground === '#ffffff' ? 'white' : 'dark'} text. In Dark it is ${primaryBtn.dark.surface} with ${primaryBtn.dark.foreground === '#ffffff' ? 'white' : 'dark'} text. Check boxes, toggles and progress bars follow. Links and tints keep your primary color.` : 'Off: the primary button uses your primary color. Turn this on for a black or neutral button next to a colored brand, for example when your brand color is a red that looks like the delete button.'}</p>
            {failing.length > 0 && (
              <Alert color="warning" title="Contrast too low">
                {failing.map((f) => `${f.label}: ${f.ratio.toFixed(1)}:1 (at least ${f.min ?? 4.5}:1)`).join('. ')}. Pick a darker color, or fix it in the token mapping.
              </Alert>
            )}
          </fieldset>

          <fieldset className="bb-fieldset">
            <legend className="bb-legend">Accent color</legend>
            <div className="bb-color">
              <input type="color" aria-label="Pick the accent color" value={accent} onChange={(e) => { setAccent(e.target.value); setAccentText(e.target.value); }} />
              <Input label="Accent hex code" hideLabel value={accentText} onChange={(e) => onAccent(e.target.value)} error={accentText && !/^#?[0-9a-f]{6}$/i.test(accentText) ? 'Use 6 characters, for example #ea580c.' : undefined} />
            </div>
            {accentScale && (
              <ol className="bb-scale" aria-label="Generated accent scale">
                {STEPS.map((s) => (
                  <li key={s} className={s === accentResult!.anchor ? 'is-anchor' : undefined} title={`${s}: ${accentScale[s]}`}>
                    <span style={{ background: accentScale[s] }} />
                    <small>{s}</small>
                  </li>
                ))}
              </ol>
            )}
            <p className="bb-note">A second brand color for highlights, badges, tags and illustrations, and for the accent button.</p>
            <Toggle label="Use my exact accent color on buttons" checked={accentExact} onChange={(e) => { setAccentExact(e.target.checked); if (!e.target.checked) setAccentOverride({}); }} />
            <p className="bb-note">{accentBtn ? `The accent button is ${accentBtn.surface}, ${accentBtn.hover} on hover and ${accentBtn.pressed} while pressed, with ${accentBtn.foreground === '#ffffff' ? 'white' : accentBtn.foreground === '#141a24' ? 'dark' : accentBtn.foreground} text.` : 'Off: the accent button uses step 400 with dark text. Turn this on for a dark accent color that needs white text.'}</p>
          </fieldset>

          <fieldset className="bb-fieldset">
            <legend className="bb-legend">Corners</legend>
            <p className="bb-note">Optional. Leave a field empty to keep the corners of the style.</p>
            <Input label="Buttons and fields" hint="A number of pixels from 0 to 40, or full for pill shapes." value={cornerControl} onChange={(e) => setCornerControl(e.target.value)} error={cornerControl.trim() && cornerControlValue === undefined ? 'Use a number from 0 to 40, or full.' : undefined} />
            <Input label="Cards and panels" hint="A number of pixels from 0 to 40. Dialogs and menus follow." value={cornerContainer} onChange={(e) => setCornerContainer(e.target.value)} error={cornerContainer.trim() && px(cornerContainer) === undefined ? 'Use a number from 0 to 40.' : undefined} />
            {radius && <p className="bb-note">{[radius.control && `Buttons and fields: ${radius.control.px === 'full' ? 'pill shape' : `${radius.control.px} px`}`, radius.containers && `Cards and panels: ${radius.containers.px} px`].filter(Boolean).join('. ')}. MyUI builds on a 4 px grid, so a size goes to the nearest radius step. The smaller and larger sizes follow.</p>}
          </fieldset>

          <fieldset className="bb-fieldset">
            <legend className="bb-legend">Headings, grays and status colors</legend>
            <p className="bb-note">Optional. Leave a field empty to keep the MyUI default.</p>
            {EXTRA.map((k) => (
              <Input key={k} label={EXTRA_LABEL[k]} placeholder="#" value={extra[k]} onChange={(e) => setExtra((x) => ({ ...x, [k]: e.target.value }))} hint={EXTRA_HINT[k]} error={extra[k].trim() && !isHex6(extra[k].trim()) ? 'Use # and 6 characters, for example #6b7585.' : undefined} />
            ))}
          </fieldset>

          <Select label="Font for text" value={body} onChange={(e) => setBody(e.target.value)} options={fontOptions} />
          <Select label="Font for titles" value={title} onChange={(e) => setTitle(e.target.value)} options={fontOptions} />

          <div className="bb-field">
            <label htmlFor="bb-logo" className="bb-legend">Logo (optional)</label>
            <input id="bb-logo" type="file" accept="image/svg+xml,image/png,image/webp" onChange={onLogo} />
            <p className="bb-note">Only for the preview. In your project, pass the logo to Header and Sidebar.</p>
          </div>
        </form>

        <section className="bb-preview" aria-label="Preview">
          <div className="bb-preview__bar">
            <h2 className="bb-h3">Preview</h2>
            <Toggle label="Show Dark" checked={showDark} onChange={(e) => setShowDark(e.target.checked)} />
          </div>
          <div className={showDark ? 'bb-preview__pair' : undefined}>
            <div data-theme="light" className="bb-preview__theme">{preview('Light')}</div>
            {showDark && <div data-theme="dark" className="bb-preview__theme">{preview('Dark')}</div>}
          </div>

          <div className="bb-output">
            <div className="bb-output__head">
              <h2 className="bb-h3">CSS for your project</h2>
              <div className="bb-row">
                <Button size="sm" hierarchy="secondary" iconLeading={<Copy />} onClick={() => copy('css', css)}>{copied === 'css' ? 'Copied' : 'Copy'}</Button>
                <Button size="sm" iconLeading={<Download />} onClick={download}>brand-{brandSlug}.css</Button>
              </div>
            </div>
            <pre className="bb-code" tabIndex={0} aria-label="CSS for your project"><code>{css}</code></pre>
          </div>
          <div className="bb-output">
            <div className="bb-output__head">
              <h2 className="bb-h3">Values for Figma</h2>
              <Button size="sm" hierarchy="secondary" iconLeading={<Copy />} onClick={() => copy('figma', figma)}>{copied === 'figma' ? 'Copied' : 'Copy'}</Button>
            </div>
            <p className="bb-note">In the ↳ brand collection, overwrite the values of the mode {STYLES.find((s) => s.id === style)!.name} with these. This also works on Figma plans with few modes. If your plan allows more modes, you can duplicate the mode and name it "{name}" instead.</p>
            <pre className="bb-code" tabIndex={0} aria-label="Values for Figma"><code>{figma}</code></pre>
          </div>
          <span className="rb-visually-hidden" role="status">{copied === 'error' ? 'Copy failed' : copied ? 'Copied to the clipboard' : ''}</span>
        </section>
      </div>
    </div>
  );
}
