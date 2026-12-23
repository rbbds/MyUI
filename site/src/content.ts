import { guides } from '../../docs/content/guides.mjs';
/**
 * All text and links of the product site live in this file.
 * Change copy here, not in the components. Language: B1 English.
 */

export const LINKS = {
  /** Storybook is built into the site, in the folder /docs (see site:build:all). Keep the slash at the end. */
  storybook: '/docs/',
  github: 'https://github.com/rbbds/MyUI',
  npm: 'https://www.npmjs.com/package/@rbbds/ui',
  changelog: 'https://github.com/rbbds/MyUI/blob/main/CHANGELOG.md',
  license: 'https://github.com/rbbds/MyUI/blob/main/LICENSE',
  issues: 'https://github.com/rbbds/MyUI/issues',
  brandSkill: 'https://github.com/rbbds/MyUI/tree/main/skills/myui-brand',
  sponsor: 'https://github.com/sponsors/rbbds',
  /** The MyUI file on Figma Community. Leave empty to show "Coming soon" on the Figma card. */
  figma: 'https://www.figma.com/community/file/1714300465603833154',
  /** GitHub Discussions, category Testimonials (form: .github/DISCUSSION_TEMPLATE/testimonials.yml). */
  feedback: 'https://github.com/rbbds/MyUI/discussions/categories/testimonials',
};

export const INSTALL = 'npm install @rbbds/ui lucide-react';

/**
 * The product video. Leave `src` empty to show the "coming soon" frame.
 * Put the MP4 and a poster image in site/public and fill in the paths.
 */
export const VIDEO = {
  src: '/myui-product-video.mp4',
  poster: '/myui-product-video.jpg',
  /** Upright version (4:5) for phones. Shown on screens up to 599 px wide. Leave `src` empty to use the wide video everywhere. */
  mobile: { src: '/myui-product-video-mobile.mp4', poster: '/myui-product-video-mobile.jpg' },
  title: 'MyUI product video',
};

export const NAV = [
  { label: 'Why MyUI', href: '#why' },
  { label: 'Features', href: '#features' },
  { label: 'Video', href: '#video' },
  { label: 'Try it', href: '#try' },
  { label: 'Components', href: '#components' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO = {
  badge: 'Free and open source, for Figma and React',
  titleStart: 'One system,',
  titleAccent: 'many faces.',
  text: 'MyUI is a white label design system for Figma and React. Pick a style, add your brand colors, fonts and logo, and start building.',
  primary: 'Get started for free',
  secondary: 'Watch the video',
  installLabel: 'Install with npm',
};

export const STATS = [
  { value: 80, suffix: '+', label: 'components' },
  { value: 3, suffix: '', label: 'styles to start from' },
  { value: 2, suffix: '', label: 'themes: light and dark' },
  { value: 0, prefix: '€', suffix: '', label: 'for Figma and React' },
];

/** The short "why" for companies, right under the hero. Keep it to five lines. */
export const REASONS = {
  eyebrow: 'Why companies use MyUI',
  title: 'One design system for every brand you build for',
  text: 'A design system of your own takes months to build and never stops asking for upkeep. MyUI gives you that base on day one.',
  items: [
    { lead: 'Stop building the same thing twice.', text: 'Buttons, forms and tables are ready, for every client and every product.' },
    { lead: 'One system, many brands.', text: 'Each brand gets its own colors, fonts and dark mode. The components stay the same.' },
    { lead: 'Design and code stay in sync.', text: 'Designers and developers use the same components, names and tokens.' },
    { lead: 'Accessible from the start.', text: 'Keyboard, focus and contrast are built in, so you fix less afterwards.' },
    { lead: 'No license costs, no lock-in.', text: 'The Figma file and the React library are free and open source. They are yours to use.' },
  ],
};

export const WHY = {
  eyebrow: 'What you get',
  title: 'Build the product. Not the buttons.',
  text: 'Most teams build the same components again for every client. MyUI gives you one base that takes on any brand.',
  items: [
    { icon: 'code', title: 'Free and open source', text: '100+ components in Figma and in React with TypeScript, with an MIT license. Use them in any project, also for clients.' },
    { icon: 'palette', title: 'One brand layer', text: 'Change colors, fonts, corner radius and border width in one place. Every component follows.' },
    { icon: 'figma', title: 'Figma and code match', text: 'The same components, the same names and the same tokens. What you design is what you build.' },
    { icon: 'accessibility', title: 'Accessible from the start', text: 'Keyboard use, focus and screen reader names are built in. Every component is checked with axe, in light and in dark.' },
    { icon: 'moon', title: 'Light and dark', text: 'Every style has a dark mode. You switch with one attribute. Try the switch at the top of this page.' },
    { icon: 'sparkles', title: 'Ready for AI tools', text: 'MyUI comes with an MCP server, llms.txt, tokens.json and a brand skill, so your AI tool knows the components and the tokens.' },
  ],
};

export const VIDEO_SECTION = {
  eyebrow: 'Video',
  title: 'See how it works',
  text: 'From install to your own brand: how designers and developers use MyUI.',
  soonTitle: 'The product video is almost ready',
  soonText: 'We are finishing the last details. In the meantime, try MyUI yourself below.',
  soonAction: 'Try it now',
};

export const TRY = {
  eyebrow: 'Try it',
  title: 'Change the brand. Keep the components.',
  text: 'This whole page is built with MyUI. Pick a style, a theme and a color, and see everything change. This is the code you need.',
  styleLabel: 'Style',
  themeLabel: 'Theme',
  colorLabel: 'Brand color',
  customColor: 'Pick your own color',
  reset: 'Reset',
  codeLabel: 'Your code',
  contrastOk: (ratio: string) => `White text on this color: ${ratio}:1. Good to read.`,
  contrastLow: (ratio: string) => `White text on this color: ${ratio}:1. The Brand builder helps you pick a color that is easy to read.`,
  styles: [
    { value: 'iris', label: 'Iris', text: 'Soft corners, indigo' },
    { value: 'forest', label: 'Forest', text: 'Square, green, serif titles' },
    { value: 'berry', label: 'Berry', text: 'Round, pink' },
  ],
  swatches: [
    { name: 'Sky blue', hex: '#0284c7' },
    { name: 'Teal', hex: '#0f766e' },
    { name: 'Orange', hex: '#c2410c' },
    { name: 'Purple', hex: '#7e22ce' },
    { name: 'Red', hex: '#be123c' },
  ],
};

export const STEPS = {
  eyebrow: 'How it works',
  title: 'From install to your own brand in three steps',
  items: [
    { title: 'Install', text: 'Add the package and import the styles. Every component works right away.', code: "npm install @rbbds/ui lucide-react\n\nimport '@rbbds/ui/styles.css';\nimport { Button } from '@rbbds/ui';" },
    { title: 'Pick a style', text: 'Start from Iris, Forest or Berry. Add dark mode with one more attribute.', code: '<html data-brand="forest" data-theme="dark">' },
    { title: 'Add your brand', text: 'Set your own colors and fonts in the brand layer. The Brand builder writes the CSS for you.', code: ':root {\n  --brand-color-primary-600: #0284c7;\n  --brand-font-body: "Manrope", sans-serif;\n}' },
  ],
};

export const COMPONENTS = {
  eyebrow: 'Components',
  title: 'Everything for apps, portals and shops',
  text: 'Forms, navigation, tables, overlays, dashboards and e-commerce. All with the same tokens and the same care.',
  action: 'See all components in Storybook',
  pause: 'Pause the moving list',
  play: 'Play the moving list',
  names: [
    'Button', 'Input', 'Select', 'Combobox', 'Date picker', 'Checkbox', 'Radio', 'Toggle', 'Slider', 'Tabs', 'Modal', 'Slideout',
    'Command menu', 'Dropdown menu', 'Tooltip', 'Toast', 'Alert', 'Table', 'Pagination', 'Sidebar', 'Header', 'Mega menu',
    'Breadcrumbs', 'Stepper', 'Card', 'Accordion', 'File upload', 'Avatar', 'Badge', 'Metric card', 'Activity feed', 'Checklist',
    'Product card', 'Cart summary', 'Price', 'Rating', 'Quantity stepper', 'Tier pricing table', 'Verification code', 'Empty state',
  ],
  tabs: { forms: 'Forms', dashboard: 'Dashboard', shop: 'Shop' },
};

/**
 * The demo video of the brand skill. It plays by itself without sound, in a loop.
 * Leave `src` empty to hide the video. `mobile` is the upright version (4:5) for phones.
 */
export const SKILL_VIDEO = {
  src: '/myui-brand-skill.mp4',
  poster: '/myui-brand-skill.jpg',
  mobile: { src: '/myui-brand-skill-mobile.mp4', poster: '/myui-brand-skill-mobile.jpg' },
  title: 'Demo: an AI assistant with the myui-brand skill reads a brand guide, a moodboard and a screenshot, puts a corner of 15 px on the 4 px grid, shows the colors, fonts and corners it found, checks the contrast, writes the brand files and updates the variables in the MyUI Figma file.',
  play: 'Play the demo',
  pause: 'Pause the demo',
  soundOn: 'Turn the sound on',
  soundOff: 'Turn the sound off',
};

export const BRAND_SKILL = {
  eyebrow: 'Brand skill',
  title: 'Have a brand guide? Let AI do the setup.',
  text: 'MyUI comes with a skill for AI tools. Your AI assistant reads your brand guide, screenshots or moodboard and writes the brand tokens for you. For your code, and for your Figma file too.',
  items: [
    { title: 'Add the skill', text: 'Add the myui-brand skill to your AI tool. It comes with the npm package.' },
    { title: 'Share your brand', text: 'Give it a brand guide (PDF), screenshots or a moodboard. One good source is enough.' },
    { title: 'Check what it found', text: 'You get advice and a table with the colors, fonts and corners. Nothing is built before you say yes.' },
    { title: 'Get your brand', text: 'You get the CSS for React, with a contrast check. Is Figma connected to your AI tool? Then it updates your MyUI Figma file too.' },
  ],
  note: 'The skill runs in your own AI tool. Your brand guide is not sent to us.',
  action: 'How to add the skill',
};

export const PRICING = {
  eyebrow: 'Pricing',
  title: 'Free. For designers and developers.',
  text: 'The Figma file and the React library are both free and open source, with an MIT license. No subscription, no account, no catch.',
  soon: 'Coming soon',
  available: 'Available now',
  support: { text: 'MyUI is free and stays free. Does it help you?', feedback: 'Share your story', or: 'or', action: 'sponsor the work on GitHub' },
  note: 'Use MyUI for as many projects as you want, also for clients. The Figma file needs a paid Figma plan (Professional or higher). There is no personal support. Updates arrive when they are ready.',
  plans: [
    {
      id: 'figma', name: 'Figma file', price: 0, period: 'Free, forever', text: 'Open source on Figma Community.',
      features: ['The full MyUI Figma library', 'Every component with all its states', 'Iris, Forest and Berry, in light and dark', 'Page templates for every screen size', 'Add your brand by hand or with the brand skill'],
      action: 'Get the Figma file', href: LINKS.figma, featured: false,
    },
    {
      id: 'react', name: 'React library', price: 0, period: 'Free, forever', text: 'Open source with an MIT license.',
      features: ['100+ components in React and TypeScript', 'Iris, Forest and Berry, in light and dark', 'Storybook with docs for every component', 'Brand builder and brand skill', 'Updates through npm'],
      action: 'Install from npm', href: LINKS.npm, featured: true,
    },
  ],
};

export const FAQ = {
  eyebrow: 'FAQ',
  title: 'Questions and answers',
  items: [
    { id: 'what', q: 'What is MyUI?', a: 'MyUI is a white label design system. It has a Figma library for designers and a React library for developers. Both use the same components, names and tokens. You pick a style and add your own brand.' },
    { id: 'free', q: 'Is MyUI really free?', a: 'Yes. The Figma file and the React library are both free and open source, with an MIT license. You can use them in your own projects and in projects for clients, without paying.' },
    { id: 'deliver', q: 'How do I get the Figma file?', a: 'Open MyUI on Figma Community and click Open in Figma. Figma puts a copy in your drafts. Move it to your team and publish it as a library. The page How to use in the file shows every step.' },
    { id: 'figma-updates', q: 'How do I update the Figma file?', a: 'Your copy does not update by itself. When there is a new version, open it again on Figma Community and use Swap library in your project files. Did you add your own brand? Add it to the new file first. The changelog shows what changed.' },
    { id: 'figma-plan', q: 'Does the Figma file work on a free Figma account?', a: 'No. MyUI uses variable modes: for light and dark, for the styles, for sizes and for screen sizes. Figma only gives modes on a paid plan, so you need Professional or higher. The React library has no such limit.' },
    { id: 'brand', q: 'How do I add my own brand?', a: 'Change the brand tokens: colors, fonts, corners, border width and the color of the primary button. Use the Brand builder in Storybook, or let the brand skill read your brand guide. You do not change the components.' },
    { id: 'figma-brand', q: 'Can the brand skill update my Figma file?', a: 'Yes, when your AI tool is connected to Figma. Figma calls this the Figma MCP server. The skill shows a plan first and waits for your yes. It only changes the brand variables. You choose: only your brand, or your brand next to the examples. How many brands fit in one file depends on your paid Figma plan. No connection? Then you get the values to type in by hand.' },
    { id: 'red', q: 'My brand color is red. Will my buttons look like delete buttons?', a: 'They do not have to. The primary button can have its own color, for example black. Your red stays the brand color in links and accents. The brand skill gives this advice when it sees a red brand color, and you decide.' },
    { id: 'grid', q: 'My brand guide uses sizes like 15 px. Does that work?', a: 'MyUI builds on a 4 px grid, so components line up. Corners from your brand guide go to the nearest step: 15 px becomes 16 px. The skill tells you what it changed. Spacing and component sizes stay the same for every brand.' },
    { id: 'dark', q: 'Does it have a dark mode?', a: 'Yes. Every style has a light and a dark theme. You switch with one attribute, for the whole page or for one section.' },
    { id: 'stack', q: 'What do I need to use the React library?', a: 'React 18 or newer. The components are written in TypeScript and styled with CSS variables. There is no CSS-in-JS and you do not need Tailwind. It also works with the Next.js App Router.' },
    { id: 'a11y', q: 'Is MyUI accessible?', a: 'Accessibility is part of every component: keyboard use, focus, screen reader names and contrast. We test every component with axe, in light and dark and in all three styles. A test can not find everything, so always check your own pages too.' },
    { id: 'update-2', q: 'How do I update to version 2?', a: 'Run npm install @rbbds/ui@2. Version 2 only removes old names of props that were deprecated in version 1. The look and the tokens stay the same, and in Figma you do not have to change anything. Do you build with AI? Give your assistant this prompt: "Update this project to @rbbds/ui 2.0.0. Read node_modules/@rbbds/ui/MIGRATION-2.0.md first, change every old name, run the type check and list what you are not sure about."' },
    { id: 'feedback', q: 'How can I share my feedback?', a: 'We would love to hear how you use MyUI. Share it in GitHub Discussions, in the category Testimonials. With your permission, we show your words on this site. Found a bug? Report it on GitHub.' },
    { id: 'sponsor', q: 'Can I support MyUI?', a: 'Yes, and thank you. MyUI is free and open source. If it saves you time, you can sponsor the work on GitHub Sponsors, once or every month. It is a thank you: sponsors do not get extra features or support.' },
    { id: 'support', q: 'Do I get support and updates?', a: 'Updates arrive when they are ready, and the changelog shows what changed. There is no personal support. Did you find a bug? Report it on GitHub.' },
  ],
};

export const CTA = {
  title: 'Start with MyUI, for free',
  text: 'Install the React library or open the Figma file, pick a style and build your first page today.',
  primary: 'Open the docs',
  secondary: 'View on GitHub',
};

/** The thank-you toast after the first copy of an install command or code example. */
export const SPONSOR = {
  title: 'Thanks for trying MyUI',
  text: 'MyUI is free and stays free. Does it save you time?',
  action: 'Sponsor the work on GitHub',
};

export const FOOTER = {
  tagline: 'Eyes on every detail',
  groups: [
    { title: 'Product', links: [{ label: 'Why MyUI', href: '#why' }, { label: 'Features', href: '#features' }, { label: 'Components', href: '#components' }, { label: 'Pricing', href: '#pricing' }, { label: 'FAQ', href: '#faq' }] },
    { title: 'Developers', links: [{ label: 'Storybook', href: LINKS.storybook }, { label: 'GitHub', href: LINKS.github }, { label: 'npm', href: LINKS.npm }, { label: 'Changelog', href: LINKS.changelog }, { label: 'Sponsor MyUI', href: LINKS.sponsor }] },
  ],
  legal: [{ label: 'MIT license', href: LINKS.license }, { label: 'Third-party licenses', href: '/licenses/' }, { label: 'Report a bug', href: LINKS.issues }],
  copyright: '© 2026 Robert Trimp. Icons by Lucide. Fonts: Inter and Source Serif 4.',
};

export const UI = {
  skip: 'Skip to main content',
  toDark: 'Switch to dark mode',
  toLight: 'Switch to light mode',
  github: 'MyUI on GitHub',
  home: 'MyUI, to the top of the page',
  homePage: 'MyUI, to the home page',
  /** Button under the example screen on iPhone and iPad. iOS only gives the tilt of the device after a press and a system question. */
  tilt: 'Move it with your phone',
};

export const NOT_FOUND = {
  eyebrow: 'Error 404',
  title: 'We cannot find this page',
  text: 'The page may have moved, or the link has a typo. Check the address, or go to the home page.',
  home: 'Go to the home page',
  docs: 'Open Storybook',
};

/** The page /licenses/: the guide "Third-party licenses" from docs/content/guides.mjs, the same text as in Storybook and Figma. */
export const LICENSES = guides.find((g) => g.id === 'licenses')!;
