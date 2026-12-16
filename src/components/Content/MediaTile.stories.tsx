import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState } from 'react';
import { LocaleProvider } from '../../utils/locale';
import { nlNL } from '../../locales/nl-NL';
import { MediaTile, MediaTileGroup, MediaTileUpload, type MediaTileStatus } from './MediaTile';

const meta: Meta = { title: 'Content/Media tile', parameters: { layout: 'padded' }, tags: ['upload', 'file picker', 'image picker', 'logo'] };
export default meta;
type Story = StoryObj;

const svg = (body: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90">${body}</svg>`)}`;
const LOGOS = {
  circle: svg('<circle cx="60" cy="45" r="26" fill="#2b4c9b"/><circle cx="60" cy="45" r="12" fill="#fff"/>'),
  wave: svg('<path d="M10 55 Q35 25 60 45 T110 35" stroke="#1f7a4d" stroke-width="10" fill="none" stroke-linecap="round"/>'),
  square: svg('<rect x="36" y="21" width="48" height="48" rx="8" fill="#222"/><rect x="50" y="35" width="20" height="20" fill="#e0b400"/>'),
};
const img = (src: string) => <img src={src} alt="" />;

interface Item { id: string; name: string; meta: string; src?: string; status: MediaTileStatus; statusText?: string; progress?: number }

/** Choose one file, or add one. A new file uploads, is checked, and gets a result. Remove is a separate button. */
export const Default: Story = {
  render: function Render() {
    const [items, setItems] = useState<Item[]>([
      { id: 'a', name: 'logo-blue.svg', meta: 'SVG · 24 KB', src: LOGOS.circle, status: 'approved', statusText: 'Ready to print' },
      { id: 'b', name: 'logo-photo.jpg', meta: 'JPG · 1.2 MB', src: LOGOS.wave, status: 'warning', statusText: 'Low resolution for this size' },
      { id: 'c', name: 'logo-black.pdf', meta: 'PDF · 310 KB', src: LOGOS.square, status: 'unknown', statusText: 'Checked by hand before print' },
    ]);
    const [value, setValue] = useState('a');
    const timers = useRef<number[]>([]);
    useEffect(() => () => timers.current.forEach(clearTimeout), []);
    const update = (id: string, patch: Partial<Item>) => setItems((list) => list.map((i) => (i.id === id ? { ...i, ...patch } : i)));
    const add = (files: File[]) => files.forEach((f, k) => {
      const id = `${Date.now()}-${k}`;
      setItems((list) => [...list, { id, name: f.name, meta: `${Math.max(1, Math.round(f.size / 1024))} KB`, status: 'uploading', progress: 30 }]);
      timers.current.push(window.setTimeout(() => update(id, { progress: 80 }), 400));
      timers.current.push(window.setTimeout(() => update(id, { status: 'checking', statusText: 'Checking file…' }), 900));
      timers.current.push(window.setTimeout(() => update(id, { status: 'approved', statusText: 'Ready to print' }), 2200));
    });
    return (
      <div style={{ maxWidth: 900 }}>
        <MediaTileGroup legend="Choose a logo">
          {items.map((i) => (
            <MediaTile key={i.id} name="logo" value={i.id} checked={value === i.id} onChange={() => setValue(i.id)} title={i.name} meta={i.meta} preview={i.src ? img(i.src) : undefined}
              status={i.status} statusText={i.statusText} progress={i.progress} onRemove={() => setItems((list) => list.filter((x) => x.id !== i.id))} />
          ))}
          <MediaTileUpload onFiles={add} hint="PNG, SVG or PDF" accept=".png,.svg,.pdf,.jpg" />
        </MediaTileGroup>
      </div>
    );
  },
};

/** Every status has an icon and a line of text. Uploading and error cannot be chosen. Unknown is not an alarm: say who checks it. */
export const Statuses: Story = {
  render: () => (
    <div style={{ maxWidth: 900 }}>
      <MediaTileGroup legend="All statuses">
        <MediaTile name="s" title="none.png" meta="PNG · 1.2 MB" />
        <MediaTile name="s" title="uploading.png" meta="45%" status="uploading" progress={45} />
        <MediaTile name="s" title="checking.png" meta="PNG · 1.2 MB" status="checking" statusText="Checking file…" />
        <MediaTile name="s" title="approved.png" meta="PNG · 1.2 MB" status="approved" statusText="Ready to print" defaultChecked />
        <MediaTile name="s" title="warning.png" meta="PNG · 1.2 MB" status="warning" statusText="Low resolution for this size" />
        <MediaTile name="s" title="unknown.pdf" meta="PDF · 310 KB" status="unknown" statusText="Checked by hand before print" />
        <MediaTile name="s" title="error.png" meta="PNG · 48 MB" status="error" statusText="Too large. The maximum is 25 MB." onRemove={() => {}} />
        <MediaTile name="s" title="disabled.png" meta="PNG · 1.2 MB" disabled />
        <MediaTileUpload onFiles={() => {}} hint="PNG, SVG or PDF" />
      </MediaTileGroup>
    </div>
  ),
};

/** Several files with type="checkbox", for example images for a gallery. */
export const Multiple: Story = {
  render: () => (
    <div style={{ maxWidth: 900 }}>
      <MediaTileGroup legend="Choose images">
        <MediaTile type="checkbox" title="logo-blue.svg" meta="SVG · 24 KB" preview={img(LOGOS.circle)} defaultChecked />
        <MediaTile type="checkbox" title="logo-photo.jpg" meta="JPG · 1.2 MB" preview={img(LOGOS.wave)} />
        <MediaTile type="checkbox" title="logo-black.pdf" meta="PDF · 310 KB" preview={img(LOGOS.square)} defaultChecked />
      </MediaTileGroup>
    </div>
  ),
};

/** Button names come from the LocaleProvider. File names, meta and status texts are yours. */
export const Dutch: Story = {
  render: () => (
    <LocaleProvider locale={nlNL}>
      <div style={{ maxWidth: 900 }} lang="nl">
        <MediaTileGroup legend="Kies een logo">
          <MediaTile name="nl" title="logo-blauw.svg" meta="SVG · 24 KB" preview={img(LOGOS.circle)} status="approved" statusText="Klaar om te drukken" defaultChecked onRemove={() => {}} />
          <MediaTile name="nl" title="logo-foto.jpg" meta="JPG · 1,2 MB" preview={img(LOGOS.wave)} status="warning" statusText="Lage resolutie voor dit formaat" onRemove={() => {}} />
          <MediaTileUpload onFiles={() => {}} hint="PNG, SVG of PDF" />
        </MediaTileGroup>
      </div>
    </LocaleProvider>
  ),
};
