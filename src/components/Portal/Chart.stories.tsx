import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chart } from './Chart';
import { Card } from '../Content/Content';

const meta: Meta<typeof Chart> = {
  title: 'Data display/Chart',
  component: Chart,
  parameters: { layout: 'padded' },
  decorators: [(S) => <div style={{ maxWidth: 560 }}><S /></div>],
};
export default meta;
type Story = StoryObj<typeof Chart>;

const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
const series = [{ label: 'Online', values: [60, 75, 50, 85] }, { label: 'In store', values: [45, 55, 70, 65] }];
const segments = [{ label: 'Direct', value: 558 }, { label: 'Search', value: 372 }, { label: 'Social', value: 186 }, { label: 'Other', value: 124, remainder: true }];
const source = 'Source: sales data, 2026';

export const Line: Story = { args: { type: 'line', categories: quarters, series, max: 100, description: 'Orders per quarter, in thousands.', summary: 'Online orders grew from 60 to 85 thousand over the year, with a dip in Q3. Store orders peaked in Q3 at 70 thousand.', source } };

export const Area: Story = { args: { type: 'area', categories: quarters, series: [series[0]], max: 100, description: 'Visitors per quarter, in thousands.', summary: 'Visitors grew from 60 to 85 thousand over the year, with a dip in Q3.', source } };

export const Bar: Story = { args: { type: 'bar', categories: quarters, series, max: 100, description: 'Orders per quarter, in thousands.', summary: 'Online orders were higher than store orders in every quarter except Q3.', source } };

/** Series 1 sits at the bottom. The y-axis runs to the highest total. */
export const StackedColumn: Story = { args: { type: 'stacked-column', categories: quarters, series, description: 'Orders per quarter, online and in store together, in thousands.', summary: 'Total orders rose from 105 thousand in Q1 to 150 thousand in Q4. Online made up the larger part in every quarter except Q3.', source } };

export const StackedBar: Story = { args: { type: 'stacked-bar', segments, description: 'Where orders come from, as a share of the total.', summary: 'Almost half of all orders come in directly. Search brings in 30 percent.', source } };

export const Donut: Story = { args: { type: 'donut', segments, total: '1,240', description: 'Where orders come from, as a share of the total.', summary: 'Of 1,240 orders, almost half came in directly. Search brought in 30 percent.', source } };

/** A donut without a hole. Use at most 5 parts. */
export const Pie: Story = { args: { type: 'pie', segments, description: 'Where orders come from, as a share of the total.', summary: 'Almost half of all orders come in directly. Search brings in 30 percent.', source } };

export const Progress: Story = { args: { type: 'progress', value: 34000, max: 50000, valueLabel: 'of the yearly target', minLabel: '€0', maxLabel: '€50,000', formatValue: (v: number) => `€${v.toLocaleString('en-US')}`, description: 'Revenue this year against the target.', summary: 'Revenue this year against the yearly target', source } };

/** Six series is the most. All six colors and the remainder color in one chart. */
export const AllColors: Story = { args: { type: 'stacked-bar', segments: [{ label: 'One', value: 30 }, { label: 'Two', value: 20 }, { label: 'Three', value: 15 }, { label: 'Four', value: 12 }, { label: 'Five', value: 10 }, { label: 'Six', value: 8 }, { label: 'Other', value: 5, remainder: true }], description: 'The six series colors and the remainder color, in order.', summary: 'Seven parts: 30, 20, 15, 12, 10, 8 and 5 percent.' } };

/** A chart has no title of its own. Put it in a Card. */
export const InCard: Story = { render: () => <Card title="Orders" headingLevel={2}><Chart type="bar" categories={quarters} series={series} max={100} description="Per quarter, in thousands." summary="Online orders were higher than store orders in every quarter except Q3." /></Card> };
