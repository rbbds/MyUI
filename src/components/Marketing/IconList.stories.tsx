import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconList, IconListItem } from './IconList';

const meta: Meta<typeof IconList> = { title: 'Marketing/Icon list', component: IconList, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof IconList>;

const items = [['One look.', 'Every product of your company looks and works the same way.'], ['Faster to build.', 'Teams use ready components instead of building them again.'], ['Accessible.', 'Keyboard, focus and contrast are part of every component.']];

/** A check and a text with a bold start. */
export const Default: Story = { render: () => <IconList>{items.map(([l, t]) => <IconListItem key={l} lead={l}>{t}</IconListItem>)}</IconList> };

/** With a line between the items. */
export const Divided: Story = { render: () => <IconList divided>{items.map(([l, t]) => <IconListItem key={l} lead={l}>{t}</IconListItem>)}</IconList> };

/** Small, for example in a card. */
export const Small: Story = { render: () => <IconList size="sm">{['Unlimited projects', 'Up to 10 team members', 'Support by email'].map((t) => <IconListItem key={t}>{t}</IconListItem>)}</IconList> };
