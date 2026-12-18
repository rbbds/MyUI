import type { Preview } from '@storybook/react-vite';
import '@fontsource-variable/inter';
import '../src/styles/index.css';
import '@fontsource/source-serif-4/400.css';
import '@fontsource/source-serif-4/600.css';
import '@fontsource/source-serif-4/700.css';
import { LocaleProvider } from '../src/utils/locale';
import { nlNL } from '../src/locales/nl-NL';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Color mode',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
    brand: {
      description: 'Brand mode (Figma: brand/wl collection)',
      toolbar: {
        title: 'Brand',
        icon: 'paintbrush',
        items: [
          { value: 'iris', title: 'Iris (default, soft)' },
          { value: 'forest', title: 'Forest (square)' },
          { value: 'berry', title: 'Berry (round)' },
        ],
        dynamicTitle: true,
      },
    },
    motion: {
      description: 'Motion (data-motion): how much moves',
      toolbar: {
        title: 'Motion',
        icon: 'lightning',
        items: [
          { value: 'full', title: 'Motion: full' },
          { value: 'reduced', title: 'Motion: reduced' },
          { value: 'none', title: 'Motion: none' },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      description: 'Language: formats and built-in texts (LocaleProvider)',
      toolbar: {
        title: 'Locale',
        icon: 'globe',
        items: [
          { value: 'en-US', title: 'English (en-US)' },
          { value: 'nl-NL', title: 'Nederlands (nl-NL)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light', brand: 'iris', motion: 'full', locale: 'en-US' },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme ?? 'light';
      document.documentElement.setAttribute('data-theme', theme);
      const motion = context.globals.motion ?? 'full';
      if (motion === 'full') document.documentElement.removeAttribute('data-motion');
      else document.documentElement.setAttribute('data-motion', motion);
      // The Brand builder sets data-brand and the brand colors itself; the toolbar must not interfere.
      if (!context.parameters.brandControlledByStory) {
        const brand = context.globals.brand ?? 'iris';
        if (brand === 'iris') document.documentElement.removeAttribute('data-brand');
        else document.documentElement.setAttribute('data-brand', brand);
      }
      return (
        <div data-theme={theme} style={{ background: 'var(--color-surface-primary)', color: 'var(--color-foreground-primary)', fontFamily: 'var(--brand-font-body)', padding: 24, minHeight: context.viewMode === 'docs' ? undefined : '100vh', boxSizing: 'border-box' }}>
          <LocaleProvider locale={context.globals.locale === 'nl-NL' ? nlNL : 'en-US'}><Story /></LocaleProvider>
        </div>
      );
    },
  ],
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    a11y: { test: 'todo' },
    // Show the JSX that the story renders. The thin *.stories.tsx files re-export stories from *.cases.tsx,
    // so the static source would only show "S.StoryName".
    docs: { source: { type: 'dynamic', excludeDecorators: true } },
    options: { storySort: { order: ['Introduction', 'Getting started', ['For designers', 'For developers', 'Versioning', 'Building components', 'Motion and effects', 'Product configurator', 'Third-party licenses'], 'Brand builder', 'Foundations', 'Buttons', ['Button', ['Docs', '*'], 'Button destructive', ['Docs', '*'], 'Button icon', ['Docs', '*'], 'Button group', ['Docs', '*']], 'Form inputs', ['Input', ['Docs', '*'], 'Select', ['Docs', '*'], 'Textarea', ['Docs', '*'], 'Slider', ['Docs', '*'], 'Search input', ['Docs', '*'], 'Range slider', ['Docs', '*'], 'Date picker', ['Docs', '*'], 'Date range picker', ['Docs', '*'], 'Combobox', ['Docs', '*'], 'Multi-select', ['Docs', '*'], 'Verification code', ['Docs', '*'], 'Password input', ['Docs', '*'], 'Copy input', ['Docs', '*']], 'Selection controls', ['Checkbox', ['Docs', '*'], 'Radio', ['Docs', '*'], 'Toggle', ['Docs', '*'], 'Selection card', ['Docs', '*']], 'Badges & tags', ['Badge', ['Docs', '*'], 'Tag', ['Docs', '*'], 'Status indicator', ['Docs', '*']], 'Avatars', ['Avatar', ['Docs', '*'], 'Avatar group', ['Docs', '*']], 'Feedback', ['Banner', ['Docs', '*'], 'Alert', ['Docs', '*'], 'Toast', ['Docs', '*'], 'Tooltip', ['Docs', '*'], 'Progress', ['Docs', '*']], 'Overlays', ['Dropdown menu', ['Docs', '*'], 'Modal', ['Docs', '*'], 'Slideout', ['Docs', '*'], 'Command menu', ['Docs', '*'], 'Notifications', ['Docs', '*'], 'Popover', ['Docs', '*']], 'Navigation', ['Page header', ['Docs', '*'], 'Section header', ['Docs', '*'], 'Header', ['Docs', '*'], 'Sidebar', ['Docs', '*'], 'Nav item', ['Docs', '*'], 'Tabs', ['Docs', '*'], 'Breadcrumbs', ['Docs', '*'], 'Pagination', ['Docs', '*'], 'Stepper', ['Docs', '*'], 'Bottom navigation', ['Docs', '*'], 'Footer', ['Docs', '*']], 'Data display', ['Table', ['Docs', '*'], 'Metric card', ['Docs', '*'], 'Chart', ['Docs', '*'], 'Description list', ['Docs', '*'], 'Document list', ['Docs', '*'], 'Activity feed', ['Docs', '*']], 'Content', ['Card', ['Docs', '*'], 'Carousel', ['Docs', '*'], 'Accordion', ['Docs', '*'], 'Empty state', ['Docs', '*'], 'File upload', ['Docs', '*'], 'Settings section', ['Docs', '*'], 'Checklist', ['Docs', '*']], 'E-commerce', ['Product card', ['Docs', '*'], 'Product grid', ['Docs', '*'], 'Price', ['Docs', '*'], 'Rating', ['Docs', '*'], 'Quantity stepper', ['Docs', '*'], 'Stock indicator', ['Docs', '*'], 'Product gallery', ['Docs', '*'], 'Variant picker', ['Docs', '*'], 'Add to cart', ['Docs', '*'], 'Cart item', ['Docs', '*'], 'Cart summary', ['Docs', '*'], 'Promo code', ['Docs', '*'], 'Mini cart', ['Docs', '*'], 'Checkout options', ['Docs', '*'], 'Address fields', ['Docs', '*'], 'Filter group', ['Docs', '*'], 'Active filters', ['Docs', '*'], 'Examples', ['Docs', '*']], 'Account', ['Examples', ['Docs', '*']], 'Marketing', ['Hero', ['Docs', '*'], 'Feature item', ['Docs', '*'], 'Pricing card', ['Docs', '*'], 'Testimonial', ['Docs', '*'], 'Stat', ['Docs', '*'], 'Icon list', ['Docs', '*'], 'CTA section', ['Docs', '*']], 'Templates', 'Utilities', ['Divider', ['Docs', '*'], 'Featured icon', ['Docs', '*'], 'Spinner', ['Docs', '*'], 'Skeleton', ['Docs', '*'], 'Kbd', ['Docs', '*'], 'Close button', ['Docs', '*'], 'Code block', ['Docs', '*'], 'Skip link', ['Docs', '*']]] } },
  },
};
export default preview;
