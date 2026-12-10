import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer } from './Footer';

const meta: Meta<typeof Footer> = {
  title: 'Navigation/Footer',
  component: Footer,
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof Footer>;

const logo = <a href="#" style={{ font: 'inherit', fontWeight: 700, color: 'var(--color-foreground-heading)', textDecoration: 'none' }}>Northlight</a>;
const columns = [
  { title: 'Product', links: [{ label: 'Features', href: '#features' }, { label: 'Pricing', href: '#pricing' }, { label: 'Changelog', href: '#changelog' }, { label: 'Roadmap', href: '#roadmap' }] },
  { title: 'Company', links: [{ label: 'About us', href: '#about' }, { label: 'Careers', href: '#careers' }, { label: 'Contact', href: '#contact' }] },
  { title: 'Support', links: [{ label: 'Help center', href: '#help' }, { label: 'Status', href: '#status' }, { label: 'Accessibility', href: '#accessibility' }] },
];
const legalLinks = [{ label: 'Privacy', href: '#privacy' }, { label: 'Terms', href: '#terms' }, { label: 'Cookies', href: '#cookies' }];
const copyright = '© 2026 Northlight. All rights reserved.';

/** The large footer: logo and tagline, groups of links, and a bottom bar. */
export const Columns: Story = { args: { logo, tagline: 'Calm tools for teams that ship.', columns, legalLinks, copyright } };

/** One row, for a small site or an app. */
export const Simple: Story = { args: { logo, links: [{ label: 'About us', href: '#about' }, { label: 'Contact', href: '#contact' }], legalLinks: legalLinks.slice(0, 2), copyright } };

/** The link of the page you are on is marked with aria-current. */
export const CurrentPage: Story = { args: { logo, columns: columns.map((c, k) => (k ? c : { ...c, links: c.links.map((l, i) => (i === 1 ? { ...l, current: true } : l)) })), legalLinks, copyright } };
