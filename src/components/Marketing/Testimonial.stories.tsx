import type { Meta, StoryObj } from '@storybook/react-vite';
import { Testimonial } from './Testimonial';
import { TestimonialGrid } from './FeatureItem';
import { Avatar } from '../Display/Display';

const meta: Meta<typeof Testimonial> = {
  title: 'Marketing/Testimonial',
  component: Testimonial,
  parameters: { layout: 'padded', docs: { description: { component: 'The texts below are placeholders. Only use real quotes, with permission.' } } },
  args: { quote: 'Write the words of a real customer here. One or two sentences about what changed for them.', name: 'Name Surname', jobTitle: 'Role, Company', avatar: <Avatar name="Name Surname" initials="NS" /> },
};
export default meta;
type Story = StoryObj<typeof Testimonial>;

/** Three quotes in a grid. */
export const Cards: Story = { render: (args) => <TestimonialGrid aria-label="What customers say"><Testimonial {...args} /><Testimonial {...args} /><Testimonial {...args} /></TestimonialGrid> };

/** One big quote in the middle of a section. */
export const Large: Story = { args: { variant: 'large' } };

/** With the stars this customer gave. */
export const WithRating: Story = { decorators: [(S) => <div style={{ maxWidth: 360 }}><S /></div>], args: { rating: 5 } };
