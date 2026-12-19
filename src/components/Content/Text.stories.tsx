import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text, TextLink, type TextVariant } from './Text';

const meta: Meta<typeof Text> = {
  title: 'Content/Text',
  component: Text,
  args: { variant: 'paragraph-regular', children: 'Text goes here' },
  argTypes: { variant: { control: 'select' }, color: { control: 'select' }, align: { control: 'inline-radio', options: ['start', 'center', 'end'] } },
};
export default meta;
type Story = StoryObj<typeof Text>;

export const Playground: Story = {};

const all: Array<[TextVariant, string]> = [
  ['display', 'Display: a hero or campaign title'], ['h1', 'H1: the title of the page'], ['h2', 'H2: a section'], ['h3', 'H3: a part of a section'], ['h4', 'H4: a card or panel title'], ['h5', 'H5: a small group title'],
  ['paragraph-regular', 'Paragraph regular: body text'], ['paragraph-medium', 'Paragraph medium: a lead-in or a value'], ['paragraph-semibold', 'Paragraph semibold: a label that must stand out'], ['paragraph-bold', 'Paragraph bold: a short emphasis'],
  ['small-regular', 'Small regular: secondary text, hints'], ['small-medium', 'Small medium: labels'], ['small-semibold', 'Small semibold: small titles'], ['small-bold', 'Small bold: rare, for counts'],
  ['caption-regular', 'Caption regular: a description, a date, a source'], ['caption-medium', 'Caption medium'], ['caption-semibold', 'Caption semibold'],
  ['code', 'npm install @rbbds/ui'],
];
/** Every style. The element follows the style by default; in a real page choose `as` by the structure. */
export const AllStyles: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      {all.map(([v, t]) => <Text key={v} variant={v} as={v === 'code' ? 'code' : 'p'}>{t}</Text>)}
    </div>
  ),
};

/** The level comes from the page structure, the look from the design: an h2 that looks like H4. */
export const LevelAndLook: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
      <Text variant="h4" as="h2">Delivery address</Text>
      <Text variant="small-regular" color="secondary">This h2 looks like H4, because it sits in a small panel.</Text>
    </div>
  ),
};

/** A link in a sentence takes the size of the sentence. */
export const LinkInSentence: StoryObj<typeof TextLink> = {
  render: () => (
    <Text>Read the <TextLink href="#terms">terms and conditions</TextLink> before you place your order.</Text>
  ),
};

/** A link on its own: size paragraph or small, like Link paragraph and Link small in Figma. */
export const LinkOnItsOwn: StoryObj<typeof TextLink> = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--spacing-3)' }}>
      <TextLink href="#size-chart" size="paragraph">View the size chart</TextLink>
      <TextLink href="#forgot" size="small">Forgot your password?</TextLink>
    </div>
  ),
};

/** Another website: opens in a new tab, with an arrow and a text for screen readers. */
export const ExternalLink: StoryObj<typeof TextLink> = {
  render: () => <Text>Read more on <TextLink href="https://www.w3.org/WAI/" external>the W3C website</TextLink>.</Text>,
};
