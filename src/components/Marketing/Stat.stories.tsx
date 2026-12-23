import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stat, StatGroup } from './Stat';

const meta: Meta<typeof StatGroup> = { title: 'Marketing/Stat', component: StatGroup, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof StatGroup>;

const stats = [['100+', 'Components'], ['3', 'Styles'], ['2', 'Themes'], ['€0', 'For the React library']];

/** Four numbers in a row. */
export const Group: Story = { render: () => <StatGroup aria-label="In numbers">{stats.map(([v, l]) => <Stat key={l} value={v} label={l} />)}</StatGroup> };

/** Left aligned. */
export const Left: Story = { render: () => <StatGroup align="left" aria-label="In numbers">{stats.map(([v, l]) => <Stat key={l} value={v} label={l} />)}</StatGroup> };
